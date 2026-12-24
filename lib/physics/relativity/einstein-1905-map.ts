/**
 * Page map of A. Einstein, "Zur Elektrodynamik bewegter Körper", Annalen der Physik 17 (1905) 891–921, from the page breaks of the
 * German text (de.wikisource.org). Positions are page numbers with the fraction of the page already read, to about a tenth.
 */
export const PAPER = { first: 891, end: 922 } as const;

/** Start of each part: 0 is the untitled introduction, 1–10 the numbered sections. Part I (kinematics) is §1–5, part II (electrodynamics) §6–10. */
export const PAPER_SECTIONS: readonly { section: number; start: number }[] = [
  { section: 0, start: 891 },
  { section: 1, start: 892.6 },
  { section: 2, start: 895.1 },
  { section: 3, start: 897.3 },
  { section: 4, start: 903 },
  { section: 5, start: 905.3 },
  { section: 6, start: 907.2 },
  { section: 7, start: 910.7 },
  { section: 8, start: 913 },
  { section: 9, start: 916 },
  { section: 10, start: 917.5 },
];

export type PassageId = "magnet" | "announced" | "ether" | "principles" | "simultaneity" | "clock" | "thanks";

export const PASSAGES: readonly { id: PassageId; at: number; pages: string }[] = [
  { id: "magnet", at: 891.3, pages: "891" },
  { id: "announced", at: 891.95, pages: "891–892" },
  { id: "ether", at: 892.2, pages: "892" },
  { id: "principles", at: 895.2, pages: "895" },
  { id: "simultaneity", at: 897.2, pages: "897" },
  { id: "clock", at: 904.4, pages: "904" },
  { id: "thanks", at: 921.8, pages: "921" },
];

export function sectionAt(page: number): number {
  return PAPER_SECTIONS.reduce((found, s) => (s.start <= page ? s.section : found), 0);
}
