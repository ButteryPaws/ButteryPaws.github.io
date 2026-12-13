---
title: 'Deep dives — keeping long posts skimmable'
description: 'A sample post showing how to move detail out of a post into deep-dive pages.'
date: 2026-12-09
tags: ['meta', 'astro']
draft: true
---

This is a template post that shows how **deep dives** work. Copy its shape,
or delete it once you've written something real. Like `hello-world.md`, it is a
draft, so it never reaches the live site. To preview it, set `draft: false`
locally and run `pnpm dev`.

## The idea

A long post can keep each section short (a paragraph or two that tells
the story) and move the full detail to a separate page. Readers who skim
stay in the main post, and readers who want the detail click through.

A deep dive is **not** a post of its own. It doesn't show up in `/blog`, the RSS
feed, the tags pages or the home page. The only way to reach it is from the
post it belongs to.

## Where the files go

A post's deep dives live in a folder named after the post:

```
src/content/blog/deep-dives-howto.md          → /blog/deep-dives-howto
src/content/blog/deep-dives-howto/anatomy.md  → /blog/deep-dives-howto/anatomy
src/content/blog/deep-dives-howto/internals.md → /blog/deep-dives-howto/internals
```

A deep dive needs only a `title` in its frontmatter. The full set of fields,
along with ordering and drafts, is covered in the deep dive below.

[Anatomy of a deep dive: files, frontmatter and ordering](./anatomy)

## Linking to a deep dive

Link to a deep dive with `./` followed by its filename (without `.md`). Where you
put the link decides how it looks:

- **On a line of its own**, it becomes a card like the one above.
- **Inside a sentence**, it stays an ordinary link, like this one to
  [the anatomy page](./anatomy). You can even point at a heading inside it:
  [its frontmatter section](./anatomy#frontmatter).

```md
[Anatomy of a deep dive: files, frontmatter and ordering](./anatomy)
```

If a `./name` link points to a file that doesn't exist, the build fails and
names the file it expected, so a typo never ships as a broken link.

## What the reader sees

Each deep-dive page has a breadcrumb back to this post, its own table of
contents when it's long enough, and a list of this post's other deep dives.
At the bottom, **↩ back to …** returns the reader to the exact card they
clicked, which flashes briefly so they can find their place.

This post also gets an automatic "deep dives in this post" list after the
tags, so readers who skimmed past the cards can still find them.

[How it works under the hood](./internals)

## Writing your own

1. Write the post as usual: `src/content/blog/my-post.md`.
2. Create the folder `src/content/blog/my-post/`.
3. Add one Markdown file per deep dive, named in lowercase (`-` or `_` between words).
4. Summarise each section in the post and end it with a `./name` link on its own line.
5. Commit and push. GitHub Actions builds and deploys automatically.

That's it. Happy writing.
