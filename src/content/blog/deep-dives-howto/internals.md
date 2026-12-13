---
title: 'How deep dives work under the hood'
description: 'The collection, the remark plugin and the page route, in brief.'
order: 2
---

Three pieces work together, all at build time. None of it adds JavaScript to
the page.

## The collection

`src/content.config.ts` defines a `deepdives` collection that reads
`src/content/blog/*/*.md`. That means one level of folders, while the `blog`
collection reads only top-level files. A deep dive's id is `<post>/<name>`, and
the first part names its parent post.

The listing pages (`/blog`, RSS, tags, home) only ever ask for the `blog`
collection, so deep dives stay out of them without any extra filtering.

## The remark plugin

`src/lib/remark-deep-dives.ts` runs on every Markdown file under
`src/content/blog/`. For each link whose URL looks like `./name`:

1. It checks that `src/content/blog/<post>/<name>.md` exists, and fails the build if not.
2. It rewrites the URL to `/blog/<post>/<name>`.
3. If the link is the only thing in its paragraph, it turns that paragraph into
   `<aside class="deep-dive" id="deep-dive-<name>">`. That's the card. The `id` is
   what the deep dive's back-link points at.

The card's look ("▸ deep dive" label, arrow, hover and the flash when you return)
is plain CSS in `src/styles/global.css`.

## The page

`src/pages/blog/[slug]/[deepdive].astro` builds one page per deep dive using
`src/layouts/DeepDiveLayout.astro`. It skips a deep dive if it or its post is a
draft, and fails the build if a folder has no matching post.
The parent post's "deep dives in this post" list comes from `deepDivesOf()` in
`src/lib/deepdives.ts`.
