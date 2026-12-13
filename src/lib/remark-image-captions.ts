/**
 * Remark plugin: image captions.
 *
 * `![alt](/path.png "Caption text")` — an image alone in its paragraph that has
 * a Markdown title — becomes
 * `<figure class="figure"><img …><figcaption>Caption text</figcaption></figure>`.
 * Images without a title, or sitting inline in text, are left untouched.
 */

interface Node {
  type: string;
  value?: string;
  title?: string | null;
  children?: Node[];
  data?: { hName?: string; hProperties?: Record<string, unknown> };
}

const hasCaption = (n: Node) => n.type === 'image' && !!n.title;

function toFigure(img: Node): Node {
  const caption = img.title as string;
  img.title = null; // the caption replaces the hover tooltip
  return {
    type: 'paragraph',
    data: { hName: 'figure', hProperties: { className: ['figure'] } },
    children: [
      img,
      {
        type: 'emphasis', // any phrasing node; hName turns it into <figcaption>
        data: { hName: 'figcaption' },
        children: [{ type: 'text', value: caption }],
      },
    ],
  };
}

/** Split a paragraph around its captioned images: text, figure, text… */
function split(para: Node): Node[] {
  const out: Node[] = [];
  let run: Node[] = [];
  const flush = () => {
    // drop the line break that separated text from the image
    if (run[0]?.type === 'text') run[0].value = run[0].value!.replace(/^\s+/, '');
    const last = run[run.length - 1];
    if (last?.type === 'text') last.value = last.value!.replace(/\s+$/, '');
    run = run.filter((n) => n.type !== 'text' || n.value);
    if (run.length) out.push({ type: 'paragraph', children: run });
    run = [];
  };
  for (const child of para.children ?? []) {
    if (hasCaption(child)) {
      flush();
      out.push(toFigure(child));
    } else run.push(child);
  }
  flush();
  return out;
}

export default function remarkImageCaptions() {
  const walk = (node: Node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) =>
      child.type === 'paragraph' && child.children?.some(hasCaption) ? split(child) : [child]
    );
    node.children.forEach(walk);
  };

  return (tree: Node) => walk(tree);
}
