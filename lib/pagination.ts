/** One slot in a row of page numbers: a page, or a gap that stands for several. */
export type PageSlot = number | "gap";

/**
 * Which page numbers to show for `current` of `total`.
 *
 * The first and last page are always there. Near either end the row is a
 * plain run (1 2 3 4 5 6 7 … 19); in the middle the current page sits in the
 * centre with `siblings` pages on each side (1 … 7 8 9 10 11 … 19). The row
 * has the same number of slots wherever the reader is, so the buttons do not
 * move under the pointer from one page to the next.
 */
export function pageSlots(current: number, total: number, siblings = 2): PageSlot[] {
  const slots = 2 * siblings + 5;
  if (total <= slots) return Array.from({ length: total }, (_, i) => i + 1);

  const run = slots - 2; // pages in a run at either end, beside the gap and the far page
  const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i);

  if (current <= run - siblings) return [...range(1, run), "gap", total];
  if (current > total - (run - siblings)) return [1, "gap", ...range(total - run + 1, total)];
  return [1, "gap", ...range(current - siblings, current + siblings), "gap", total];
}
