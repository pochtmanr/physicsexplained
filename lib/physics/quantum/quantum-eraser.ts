/**
 * Quantum eraser with a perfect path marker (QM § 05, dictionary figure).
 *
 * Every hit has a partner, the marker, that can be asked one of two questions.
 * "Which path?" splits the hits into two halves with no fringes; the eraser
 * question splits the same hits into two halves with full fringes, half a
 * fringe apart. Where a hit lands never depends on the question. Patterns come
 * from `two-path.ts`; heights are in metres on a screen at distance L.
 */

import { eraserPattern, patternWithVisibility, slitAmplitude, type TwoSlitSetup } from "./two-path";

export type MarkerQuestion = "path" | "eraser";
export type MarkerAnswer = 1 | 2;

/** Everything on the screen: two one-slit patterns added, whatever is asked. */
export function markedPattern(y: number, s: TwoSlitSetup): number {
  return patternWithVisibility(y, s, 0);
}

/** The part of the pattern whose markers give this answer. The two parts add up to `markedPattern`. */
export function answerPattern(y: number, s: TwoSlitSetup, question: MarkerQuestion, answer: MarkerAnswer): number {
  if (question === "path") return slitAmplitude(y, s) ** 2;
  return eraserPattern(y, s, answer === 1 ? "plus" : "minus");
}

/** Chance that the marker of a hit at y gives answer 1. */
export function firstAnswerChance(y: number, s: TwoSlitSetup, question: MarkerQuestion): number {
  const all = markedPattern(y, s);
  return all === 0 ? 0.5 : answerPattern(y, s, question, 1) / all;
}

/** The answer of every marker; `draws` are uniform numbers from 0 to 1, one for each hit. */
export function markerAnswers(
  hits: ArrayLike<number>,
  draws: ArrayLike<number>,
  s: TwoSlitSetup,
  question: MarkerQuestion,
): Uint8Array {
  return Uint8Array.from({ length: hits.length }, (_, i) =>
    draws[i] < firstAnswerChance(hits[i], s, question) ? 1 : 2,
  );
}

/** Fringe contrast V of each half after the question has been asked. */
export function halfContrast(question: MarkerQuestion): number {
  return question === "eraser" ? 1 : 0;
}

/** How many of the first n values fall in each of `bins` equal bins from −half to half, if `keep` allows them. */
export function countInBins(
  values: ArrayLike<number>,
  n: number,
  half: number,
  bins: number,
  keep: (i: number) => boolean = () => true,
): number[] {
  const counts = new Array<number>(bins).fill(0);
  for (let i = 0; i < n; i++) {
    if (!keep(i)) continue;
    const b = Math.floor(((values[i] + half) / (2 * half)) * bins);
    counts[Math.min(bins - 1, Math.max(0, b))] += 1;
  }
  return counts;
}
