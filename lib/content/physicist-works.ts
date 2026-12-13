import type { MajorWork } from "./types";

const YEAR = String.raw`(?:1[4-9]|20)\d\d(?:s)?`;
const SPAN = String.raw`${YEAR}(?:\s?[–-]\s?${YEAR})?`;

const ONLY_YEAR = new RegExp(String.raw`^${SPAN}$`);
const LEADING_YEAR = new RegExp(String.raw`^(${SPAN}),\s+(.+)$`);
const TRAILING_YEAR = new RegExp(String.raw`^(.+),\s+(${SPAN})$`);
const ANY_YEAR = new RegExp(String.raw`(?<![\d.])${SPAN}(?!\d)`);

/** Pull the year out of a title, leaving the rest of the title readable. */
function splitYear(title: string): { title: string; year: string } {
  // The last bracket that mentions a year: "… (with W. Baade, 1934)".
  const brackets = [...title.matchAll(/\s*\(([^()]*)\)/g)].reverse();
  for (const match of brackets) {
    const inner = match[1].trim();
    const year = inner.match(ANY_YEAR)?.[0];
    if (!year) continue;
    const before = title.slice(0, match.index);
    const after = title.slice(match.index + match[0].length);
    if (ONLY_YEAR.test(inner)) return { title: `${before}${after}`.trim(), year };
    const rest = inner.match(LEADING_YEAR)?.[2] ?? inner.match(TRAILING_YEAR)?.[1];
    // "(founded 1887)" only makes sense with its year, so it stays whole.
    return { title: rest ? `${before} (${rest})${after}`.trim() : title, year };
  }
  const trailing = title.match(TRAILING_YEAR);
  return trailing ? { title: trailing[1], year: trailing[2] } : { title, year: "" };
}

/**
 * One entry of `meta.majorWorks`. Rows hold two shapes: an object, or one
 * string such as "The Realm of the Nebulae (1936) — his book-length account".
 * Returns null when there is no title to show.
 */
export function normalizeMajorWork(value: unknown): MajorWork | null {
  if (typeof value === "string") {
    const [head, ...tail] = value.trim().split(/\s+—\s+/);
    if (!head) return null;
    const description = tail.join(" — ");
    const work = splitYear(head);
    if (work.year || !description) return { ...work, description };
    // "The Thermodynamics of Computation — a Review (1982)"
    const fromTail = splitYear(description);
    return { title: head, year: fromTail.year, description: fromTail.title };
  }
  if (typeof value !== "object" || value === null) return null;
  const { title, year, description } = value as Record<string, unknown>;
  if (typeof title !== "string" || !title) return null;
  return {
    title,
    year: typeof year === "string" || typeof year === "number" ? String(year) : "",
    description: typeof description === "string" ? description : "",
  };
}

export function normalizeMajorWorks(value: unknown): MajorWork[] {
  if (!Array.isArray(value)) return [];
  return value.map(normalizeMajorWork).filter((work): work is MajorWork => work !== null);
}
