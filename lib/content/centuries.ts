/**
 * Grouping physicists by the century they were born in, for the physicists
 * index page and its section anchors.
 *
 * `born` is free-form text ("1564", "c. 287 BCE", "1882-12-28", "c. 100").
 */

/** Century 0 is "ancient": anyone born BCE, or with no readable year. */
export const ANCIENT = 0;

const BCE = /\b(BCE?|B\.C\.E?\.?)(?![A-Za-z])/i;

/** The birth year as a number (negative for BCE), or null if there is none. */
export function birthYear(born: string): number | null {
  const match = born.match(/\d+/);
  if (!match) return null;
  const year = parseInt(match[0], 10);
  return BCE.test(born) ? -year : year;
}

export function getCentury(born: string): number {
  const year = birthYear(born);
  if (year === null || year <= 0) return ANCIENT;
  return Math.ceil(year / 100);
}

/** Anchor suffix used on the physicists page: `#century-ancient`, `#century-c17`. */
export function centurySlug(century: number): string {
  return century <= ANCIENT ? "ancient" : `c${century}`;
}

type Translate = (
  key: string,
  values?: Record<string, string | number>,
) => string;

/** Localised label, using the `common.pages.physicists` messages. */
export function buildCenturyLabel(century: number, t: Translate): string {
  if (century <= ANCIENT) return t("centuryAncient");
  const lastTwo = century % 100;
  const lastOne = century % 10;
  let suffix: string;
  if (lastTwo >= 11 && lastTwo <= 13) suffix = t("suffixTh");
  else if (lastOne === 1) suffix = t("suffixSt");
  else if (lastOne === 2) suffix = t("suffixNd");
  else if (lastOne === 3) suffix = t("suffixRd");
  else suffix = t("suffixTh");
  return t("centuryFormat", { n: century, suffix });
}
