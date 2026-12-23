import { describe, expect, it } from "vitest";
import { landingPoints, seededRandom } from "@/lib/physics/double-slit";
import { NEBRASKA } from "@/lib/physics/quantum/one-at-a-time";
import {
  answerPattern, countInBins, firstAnswerChance, halfContrast, markedPattern, markerAnswers,
} from "@/lib/physics/quantum/quantum-eraser";
import { contrast, matterFringeSpacing, slitAmplitude } from "@/lib/physics/quantum/two-path";

const fringe = matterFringeSpacing(NEBRASKA);
const HALF = 0.6e-3;
const heights = [-0.51e-3, -0.2e-3, 0, 0.03e-3, fringe / 2, 0.44e-3];

describe("the patterns", () => {
  it("both questions split the same total", () => {
    for (const y of heights)
      for (const q of ["path", "eraser"] as const)
        expect(answerPattern(y, NEBRASKA, q, 1) + answerPattern(y, NEBRASKA, q, 2)).toBeCloseTo(markedPattern(y, NEBRASKA), 12);
  });
  it("the total is two one-slit patterns, without fringes", () => {
    for (const y of heights) expect(markedPattern(y, NEBRASKA)).toBeCloseTo(2 * slitAmplitude(y, NEBRASKA) ** 2, 12);
  });
  it("the eraser halves have full fringes, half a fringe apart", () => {
    expect(answerPattern(0, NEBRASKA, "eraser", 1)).toBeCloseTo(2, 12);
    expect(answerPattern(0, NEBRASKA, "eraser", 2)).toBeCloseTo(0, 12);
    expect(answerPattern(fringe / 2, NEBRASKA, "eraser", 1)).toBeCloseTo(0, 6);
    expect(answerPattern(fringe / 2, NEBRASKA, "eraser", 2)).toBeGreaterThan(1.8);
    expect(contrast(2, 0)).toBe(halfContrast("eraser"));
    expect(halfContrast("path")).toBe(0);
  });
  it("the path answer is a coin toss everywhere", () => {
    for (const y of heights) expect(firstAnswerChance(y, NEBRASKA, "path")).toBeCloseTo(0.5, 12);
  });
});

describe("the hits", () => {
  const n = 6000;
  const hits = landingPoints(Float32Array.from({ length: n }, seededRandom(1)), (y) => markedPattern(y, NEBRASKA), HALF);
  const draws = Float32Array.from({ length: n }, seededRandom(2));
  it("split about evenly, and the halves add up bin by bin", () => {
    for (const q of ["path", "eraser"] as const) {
      const answers = markerAnswers(hits, draws, NEBRASKA, q);
      const one = countInBins(hits, n, HALF, 60, (i) => answers[i] === 1);
      const two = countInBins(hits, n, HALF, 60, (i) => answers[i] === 2);
      const all = countInBins(hits, n, HALF, 60);
      expect(one.map((c, i) => c + two[i])).toEqual(all);
      expect(all.reduce((a, b) => a + b, 0)).toBe(n);
      expect(Math.abs(one.reduce((a, b) => a + b, 0) / n - 0.5)).toBeLessThan(0.03);
    }
  });
  it("only the eraser question leaves dark fringes", () => {
    const near = (answers: Uint8Array) => {
      let c = 0;
      for (let i = 0; i < n; i++) if (answers[i] === 2 && Math.abs(hits[i]) < fringe / 10) c++;
      return c;
    };
    expect(near(markerAnswers(hits, draws, NEBRASKA, "eraser"))).toBeLessThan(
      0.15 * near(markerAnswers(hits, draws, NEBRASKA, "path")),
    );
  });
});
