import type { Book, BookLevel } from "./types";

/** Reading levels, easiest first. The Library page shows them in this order. */
export const BOOK_LEVELS: readonly BookLevel[] = ["popular", "undergraduate", "graduate"];

/** Colour for each level, as a CSS custom property name (see `app/globals.css`). */
export const BOOK_LEVEL_COLOR: Readonly<Record<BookLevel, string>> = {
  popular: "--level-popular",
  undergraduate: "--level-undergraduate",
  graduate: "--level-graduate",
};

/**
 * The Library: fifty books worth reading, in reading order within each level.
 *
 * Only the structure is here. Titles, authors and the "why read it" line are
 * in `messages/<locale>/library.json` under `items.<slug>`.
 */
export const BOOKS: readonly Book[] = [
  // Popular: no mathematics needed.
  { slug: "six-easy-pieces", year: 1994, level: "popular", physicist: "richard-feynman" },
  { slug: "the-character-of-physical-law", year: 1965, level: "popular", physicist: "richard-feynman" },
  { slug: "qed", year: 1985, level: "popular", physicist: "richard-feynman" },
  { slug: "relativity-the-special-and-the-general-theory", year: 1916, level: "popular", physicist: "albert-einstein" },
  { slug: "the-evolution-of-physics", year: 1938, level: "popular", physicist: "albert-einstein" },
  { slug: "thirty-years-that-shook-physics", year: 1966, level: "popular" },
  { slug: "the-first-three-minutes", year: 1977, level: "popular" },
  { slug: "cosmos", year: 1980, level: "popular" },
  { slug: "a-brief-history-of-time", year: 1988, level: "popular", physicist: "stephen-hawking" },
  { slug: "the-making-of-the-atomic-bomb", year: 1986, level: "popular" },
  { slug: "black-holes-and-time-warps", year: 1994, level: "popular", physicist: "kip-thorne" },
  { slug: "the-elegant-universe", year: 1999, level: "popular" },
  { slug: "seven-brief-lessons-on-physics", year: 2014, level: "popular" },
  { slug: "the-order-of-time", year: 2017, level: "popular" },
  { slug: "the-theoretical-minimum", year: 2013, level: "popular", physicist: "leonard-susskind" },
  { slug: "the-road-to-reality", year: 2004, level: "popular", physicist: "roger-penrose" },

  // Undergraduate: the textbooks a physics degree is built on.
  { slug: "the-feynman-lectures-on-physics", year: 1964, level: "undergraduate", physicist: "richard-feynman" },
  { slug: "fundamentals-of-physics", year: 1960, level: "undergraduate" },
  { slug: "mathematical-methods-in-the-physical-sciences", year: 1966, level: "undergraduate" },
  { slug: "an-introduction-to-mechanics", year: 1973, level: "undergraduate" },
  { slug: "classical-mechanics-taylor", year: 2005, level: "undergraduate" },
  { slug: "vibrations-and-waves", year: 1971, level: "undergraduate" },
  { slug: "electricity-and-magnetism", year: 1965, level: "undergraduate", physicist: "edward-mills-purcell" },
  { slug: "a-students-guide-to-maxwells-equations", year: 2008, level: "undergraduate" },
  { slug: "introduction-to-electrodynamics", year: 1981, level: "undergraduate" },
  { slug: "optics", year: 1974, level: "undergraduate" },
  { slug: "an-introduction-to-thermal-physics", year: 1999, level: "undergraduate" },
  { slug: "thermal-physics", year: 1980, level: "undergraduate" },
  { slug: "spacetime-physics", year: 1966, level: "undergraduate", physicist: "john-archibald-wheeler" },
  { slug: "gravity-hartle", year: 2003, level: "undergraduate" },
  { slug: "introduction-to-quantum-mechanics", year: 1995, level: "undergraduate" },
  { slug: "principles-of-quantum-mechanics-shankar", year: 1980, level: "undergraduate" },
  { slug: "introduction-to-solid-state-physics", year: 1953, level: "undergraduate" },
  { slug: "introduction-to-elementary-particles", year: 1987, level: "undergraduate" },

  // Graduate texts, and the classics that started it all.
  { slug: "mechanics-landau-lifshitz", year: 1958, level: "graduate" },
  { slug: "classical-mechanics-goldstein", year: 1950, level: "graduate" },
  { slug: "mathematical-methods-of-classical-mechanics", year: 1974, level: "graduate" },
  { slug: "the-classical-theory-of-fields", year: 1941, level: "graduate" },
  { slug: "classical-electrodynamics", year: 1962, level: "graduate" },
  { slug: "statistical-mechanics-huang", year: 1963, level: "graduate" },
  { slug: "the-principles-of-quantum-mechanics", year: 1930, level: "graduate", physicist: "paul-dirac" },
  { slug: "modern-quantum-mechanics", year: 1985, level: "graduate" },
  { slug: "quantum-field-theory-in-a-nutshell", year: 2003, level: "graduate" },
  { slug: "an-introduction-to-quantum-field-theory", year: 1995, level: "graduate" },
  { slug: "spacetime-and-geometry", year: 2003, level: "graduate" },
  { slug: "gravitation", year: 1973, level: "graduate", physicist: "kip-thorne" },
  { slug: "general-relativity-wald", year: 1984, level: "graduate" },
  { slug: "dialogue-concerning-the-two-chief-world-systems", year: 1632, level: "graduate", physicist: "galileo-galilei" },
  { slug: "principia", year: 1687, level: "graduate", physicist: "isaac-newton" },
  { slug: "a-treatise-on-electricity-and-magnetism", year: 1873, level: "graduate", physicist: "james-clerk-maxwell" },
];
