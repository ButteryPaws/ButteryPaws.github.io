# ButteryPaws.github.io

My personal site — technical blogs and CTF write-ups. Built with
[Astro](https://astro.build) and deployed to GitHub Pages.

Live at **https://butterypaws.github.io**.

---

## Stack

- **Astro 5** — static site generator, content collections, Markdown.
- **Shiki** — build-time syntax highlighting for code blocks.
- Custom terminal/phosphor theme (no CSS framework), all in
  `src/styles/global.css`.
- Deployed via **GitHub Actions** (`.github/workflows/deploy.yml`) — no manual
  build step; every push to `master` publishes.

## Local development

Requires Node 24 and pnpm.

```bash
pnpm install     # install dependencies
pnpm dev         # start dev server at http://localhost:4321
pnpm build       # build the production site into dist/
pnpm preview     # serve the built site locally
```

## Writing a post

Posts are Markdown files. **The filename becomes the URL slug.**

- **Blog post** → `src/content/blog/my-post.md` → `/blog/my-post`
- **CTF write-up** → `src/content/ctf/my-writeup.md` → `/ctf/my-writeup`

### Blog frontmatter

```yaml
---
title: 'Post title'
description: 'One line shown in listings, search results, and the RSS feed.'
date: 2026-07-07
updated: 2026-07-08   # optional
tags: ['tag-one', 'tag-two']
draft: false          # true hides it from the build
---
```

### Deep dives

A long blog post can keep a section brief and move the full detail to a
**deep dive**: a page that hangs off the post and isn't listed in `/blog`, RSS,
tags or the home page. It lives in a folder named after the post:

```
src/content/blog/my-post.md              → /blog/my-post
src/content/blog/my-post/scan-chain.md   → /blog/my-post/scan-chain
```

Link to it from the post with `./<name>`. A link on a line of its own becomes a
"▸ deep dive" card, and a link inside a sentence stays a normal link:

```md
[How the scan chain was recovered](./scan-chain)
```

The build fails if a `./name` link has no matching file. Use lowercase
filenames (`-` or `_` between words). The post also gets an automatic list of its deep dives at
the bottom, and each deep dive links back to the card the reader came from.

```yaml
---
title: 'How the scan chain was recovered'   # the only required field
description: 'One line, shown in the list at the end of the post.'
date: 2026-07-07      # optional
updated: 2026-07-08   # optional
order: 1              # optional: position in the end-of-post list (then by title)
draft: false
---
```

### CTF frontmatter

Everything above, plus optional challenge metadata rendered in a card:

```yaml
---
title: 'challenge-name — one-line hook'
description: 'What the challenge was and how you solved it.'
date: 2026-07-07
event: 'picoCTF 2026'
category: 'pwn'                 # pwn | web | crypto | rev | forensics | misc
difficulty: 'easy'             # easy | medium | hard | insane
points: 100
tags: ['pwn', 'ret2win']
problem: |                     # the original prompt, rendered as Markdown
  The challenge description, as given by the organizers.
  Supports **Markdown** — links, `inline code`, etc. Line breaks are kept.
problemUrl: 'https://...'     # link to the original challenge (optional)
hints:                         # each becomes its own click-to-reveal spoiler
  - 'First nudge — also **Markdown**.'
  - 'A bigger nudge.'
flag: 'flag{...}'              # shown in a click-to-reveal spoiler
---
```

The schemas are enforced at build time — see `src/content.config.ts`.

## Personalizing

Most user-facing text lives in **`src/consts.ts`**:

- `SITE` — title, your name, the `user@host` shown in the terminal UI, the
  tagline/description.
- `SOCIALS` — your GitHub/Twitter/email links (uncomment and edit).
- `NAV` — the top navigation items.

Also worth editing:

- `src/pages/about.astro` — your bio.
- `src/pages/index.astro` — the `whoami` intro text on the landing page.
- Theme colors — the CSS custom properties at the top of
  `src/styles/global.css`.

## Deployment

The site auto-deploys on every push to `master`. **One-time setup** in the
GitHub repo:

> Settings → Pages → Build and deployment → **Source: GitHub Actions**

After that, push and watch the **Actions** tab. The workflow builds with pnpm
and publishes `dist/` to Pages.
