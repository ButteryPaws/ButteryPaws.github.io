export interface Heading {
  depth: number;
  slug: string;
  text: string;
}
export interface TocItem extends Heading {
  /** 0-based indent level among the heading depths actually used. */
  level: number;
}

/**
 * Table-of-contents entries for a page. Posts don't all use the same heading
 * levels (some use `#`/`###`, skipping `##`), so we rank the DISTINCT levels
 * actually present and indent by that rank; this compresses skipped levels
 * away. Keep the top three.
 */
export function buildToc(headings: Heading[]): TocItem[] {
  const usedDepths = [...new Set(headings.map((h) => h.depth))].sort((a, b) => a - b);
  return headings
    .map((h) => ({ ...h, level: usedDepths.indexOf(h.depth) }))
    .filter((h) => h.level <= 2);
}

/** Only long pages get a ToC. */
export const TOC_MIN_ENTRIES = 3;
