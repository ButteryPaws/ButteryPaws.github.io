import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Two collections, one shared design system:
 *   - `blog` — general technical posts
 *   - `ctf`  — CTF challenge write-ups (richer metadata: event, category, flag…)
 *
 * Add a post by dropping a Markdown file into src/content/<collection>/.
 * The filename (minus extension) becomes the URL slug.
 */

const blog = defineCollection({
  // Top-level files only: sub-folders hold a post's deep dives (see below).
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const ctf = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ctf' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Name of the CTF, e.g. "picoCTF 2025". */
    event: z.string().optional(),
    /** Challenge category: pwn | web | crypto | rev | forensics | misc … */
    category: z.string().optional(),
    difficulty: z.enum(['easy', 'medium', 'hard', 'insane']).optional(),
    points: z.number().optional(),
    /**
     * The challenge prompt, shown verbatim in a panel above the write-up so a
     * reader doesn't have to hunt for the original. Line breaks are preserved —
     * use a YAML block scalar (`problem: |`) for multi-line prompts.
     */
    problem: z.string().optional(),
    /** Link to the original challenge (organizer page, archive, etc.). */
    problemUrl: z.string().url().optional(),
    /** Progressive hints — each is rendered as its own click-to-reveal spoiler. */
    hints: z.array(z.string()).default([]),
    /** The captured flag — rendered in a spoiler block, not inline. */
    flag: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/**
 * `tidbytes` — tweet-sized stories, jokes, or a meme. No title, no per-post
 * page: the Markdown body IS the content, rendered inline in the /tidbytes feed.
 */
const tidbytes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tidbytes' }),
  schema: z.object({
    title: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/**
 * `deepdives` — detail pages that expand on one section of a blog post.
 * They live next to their post: `src/content/blog/<post>/<name>.md` is served
 * at `/blog/<post>/<name>`. The id is `<post>/<name>`, so the parent post is
 * the first path segment. They are NOT listed in /blog, RSS, tags or home;
 * readers reach them from the parent post (see src/lib/remark-deep-dives.ts).
 */
const deepdives = defineCollection({
  loader: glob({ pattern: '*/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** One line, shown in the parent post's list of deep dives. */
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    /** Sort key for the parent post's list of deep dives (then by title). */
    order: z.number().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, ctf, tidbytes, deepdives };
