---
title: 'Anatomy of a deep dive'
description: 'Files, frontmatter and ordering: everything a deep dive is made of.'
order: 1
draft: false
---

A deep dive is a Markdown file in a folder named after its post. Everything you
can do in a post's body works here too: code blocks, tables, images, quotes.

## Files

The folder name must match the post's filename exactly, or the build fails
with a "has no parent post" error:

```
src/content/blog/my-post.md
src/content/blog/my-post/
├── scan-chain.md     → /blog/my-post/scan-chain
└── timing.md         → /blog/my-post/timing
```

Use lowercase filenames with `-` or `_` as separators. The `./name` link syntax
only matches `a–z`, `0–9`, `-` and `_`.

## Frontmatter

Only `title` is required:

```yaml
---
title: 'How the scan chain was recovered'
description: 'One line, shown in the list at the end of the post.'
date: 2026-07-07      # optional: shown under the title
updated: 2026-07-08   # optional: shown next to the date
order: 1              # optional: position in the end-of-post list
draft: false          # true hides this deep dive from the build
---
```

- **`description`** appears under the title in the "deep dives in this post"
  list. It's also the page's meta description, which falls back to the
  post's description if you leave it out.
- **`order`** sorts the list. Deep dives without an `order` come after
  the ones with one, sorted by title.
- **`draft: true`** hides the page and its list entry. A card that links
  to a draft deep dive still builds, but goes nowhere, so remove or comment out
  the card too. If the *post* is a draft, all its deep dives are hidden with it.

## Linking between deep dives

Deep dives of the same post can link to each other with the same syntax.
For example, the next one is [how it works under the hood](./internals).

## Headings

A deep dive with three or more headings gets its own table of contents, just
like a post. This page has four, so it has one.
