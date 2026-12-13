import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * Remark plugin for blog "deep dives" (see the `deepdives` collection).
 *
 * In a blog post `src/content/blog/<post>.md` (or in one of its deep dives,
 * `src/content/blog/<post>/<x>.md`), a link to `./<name>` points at the deep
 * dive `src/content/blog/<post>/<name>.md`. This plugin:
 *   - rewrites the URL to `/blog/<post>/<name>` (keeping any `#fragment`),
 *   - fails the build if that deep dive doesn't exist,
 *   - turns a link that sits alone in its paragraph into a callout card:
 *     `<aside class="deep-dive" id="deep-dive-<name>"><a class="deep-dive__link">`.
 *     The id lets the deep-dive page link readers back to the card.
 * Links inside a sentence stay ordinary links. Other files are left untouched.
 */

// Minimal mdast shapes — the full types live in transitive deps we can't import.
interface Node {
  type: string;
  value?: string;
  url?: string;
  children?: Node[];
  data?: { hName?: string; hProperties?: Record<string, unknown> };
}
interface VFileLike {
  path?: string;
  fail(reason: string, place?: unknown): never;
}

const LINK = /^\.\/([a-z0-9_-]+)(#.*)?$/;

export default function remarkDeepDives() {
  const blogDir = path.resolve(process.cwd(), 'src/content/blog');

  return (tree: Node, file: VFileLike) => {
    if (!file.path) return;
    const rel = path.relative(blogDir, path.resolve(file.path));
    if (rel.startsWith('..') || path.isAbsolute(rel)) return;

    const parts = rel.split(path.sep);
    // `<post>.md` is the post itself; `<post>/<x>.md` is one of its deep dives.
    const post =
      parts.length === 1 ? parts[0].replace(/\.mdx?$/, '') : parts.length === 2 ? parts[0] : null;
    if (!post) return;

    const walk = (node: Node, parent: Node | null) => {
      if (node.type === 'link' && node.url) {
        const m = LINK.exec(node.url);
        if (m) {
          const [, name, hash = ''] = m;
          const dir = path.join(blogDir, post);
          if (!existsSync(path.join(dir, `${name}.md`)) && !existsSync(path.join(dir, `${name}.mdx`))) {
            file.fail(
              `Deep-dive link "${node.url}" has no target: expected src/content/blog/${post}/${name}.md`,
              node
            );
          }
          node.url = `/blog/${post}/${name}${hash}`;

          const alone =
            parent?.type === 'paragraph' &&
            parent.children!.every((c) => c === node || (c.type === 'text' && !c.value?.trim()));
          if (alone && parent) {
            parent.data = {
              ...parent.data,
              hName: 'aside',
              hProperties: { className: ['deep-dive'], id: `deep-dive-${name}` },
            };
            node.data = { ...node.data, hProperties: { className: ['deep-dive__link'] } };
          }
        }
      }
      node.children?.forEach((c) => walk(c, node));
    };
    walk(tree, null);
  };
}
