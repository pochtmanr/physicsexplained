import { describe, expect, it } from "vitest";
import { electronWavelength } from "@/lib/physics/quantum/matter-waves";
import {
  contrast, eraserPattern, matterFringeSpacing, pathGuess, patternWithVisibility, phasors, slitAmplitude, visibilityFor,
} from "@/lib/physics/quantum/two-path";

// The finest slits Jönsson (1961) could make; his pattern photographs used 0.5 µm slits 2.0 µm apart.
const setup = { lambda: electronWavelength(50e3), d: 1e-6, a: 0.3e-6, L: 0.35 };
const fringe = matterFringeSpacing(setup);

describe("two amplitudes", () => {
  it("50 kV electrons, 1 µm slits, 0.35 m: fringes 1.9 µm apart", () => {
    expect(setup.lambda * 1e12).toBeCloseTo(5.355, 3);
    expect(fringe * 1e6).toBeCloseTo(1.874, 3);
  });
  it("4 in the middle, 0 half a fringe away, and never the sum of the squares there", () => {
    expect(phasors(0, setup).intensity).toBeCloseTo(4, 12);
    expect(phasors(fringe / 2, setup).intensity).toBeCloseTo(0, 6);
    expect(2 * slitAmplitude(fringe / 2, setup) ** 2).toBeGreaterThan(1);
  });
  it("full visibility equals the squared sum of amplitudes", () => {
    for (const y of [0, 0.3 * fringe, 1.7 * fringe]) {
      expect(patternWithVisibility(y, setup, 1)).toBeCloseTo(phasors(y, setup).intensity, 9);
    }
  });
});

describe("which path", () => {
  it("D² + V² = 1 at every setting, and the drawn contrast is V", () => {
    for (const D of [0, 0.3, 0.6, 0.8, 1]) {
      const V = visibilityFor(D);
      expect(D * D + V * V).toBeCloseTo(1, 12);
      const wide = { ...setup, a: 1e-12 };
      expect(contrast(patternWithVisibility(0, wide, V), patternWithVisibility(fringe / 2, wide, V))).toBeCloseTo(V, 6);
    }
    expect(pathGuess(0)).toBe(0.5);
    expect(pathGuess(1)).toBe(1);
  });
  it("the eraser's two halves add to the pattern without fringes", () => {
    for (const y of [0, 0.25 * fringe, 0.8 * fringe]) {
      expect(eraserPattern(y, setup, "plus") + eraserPattern(y, setup, "minus")).toBeCloseTo(
        patternWithVisibility(y, setup, 0), 12);
    }
  });
});
