import { getCollection, type CollectionEntry } from 'astro:content';

export type DeepDive = CollectionEntry<'deepdives'>;

/** `my-post/scan-chain` → `my-post`. */
export const parentSlugOf = (d: DeepDive) => d.id.split('/')[0];
/** `my-post/scan-chain` → `scan-chain`. */
export const nameOf = (d: DeepDive) => d.id.split('/').slice(1).join('/');
export const hrefOf = (d: DeepDive) => `/blog/${d.id}`;

const byOrderThenTitle = (a: DeepDive, b: DeepDive) =>
  (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
  a.data.title.localeCompare(b.data.title);

/** Non-draft deep dives of one blog post, in list order. */
export async function deepDivesOf(postSlug: string): Promise<DeepDive[]> {
  const all = await getCollection(
    'deepdives',
    (d) => !d.data.draft && parentSlugOf(d) === postSlug
  );
  return all.sort(byOrderThenTitle);
}
