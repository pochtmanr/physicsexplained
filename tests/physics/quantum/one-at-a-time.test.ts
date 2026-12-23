import { describe, expect, it } from "vitest";
import {
  FILM_LAB_SECONDS, FILM_SECONDS, JONSSON, NEBRASKA, NEBRASKA_FRAMES, arrows, electronGap, electronsDetected,
  erasedGroup, filmTime, labSeconds, openPattern, pathDifference, sumGroupChance, wrapDegrees,
} from "@/lib/physics/quantum/one-at-a-time";
import { eraserPattern, matterFringeSpacing, patternWithVisibility, phasors } from "@/lib/physics/quantum/two-path";

const fringe = matterFringeSpacing(NEBRASKA);

describe("published geometries", () => {
  it("600 eV electrons have the paper's 50 pm and fringes of 0.184 mrad", () => {
    expect(NEBRASKA.lambda * 1e12).toBeCloseTo(50.05, 1);
    expect(fringe * 1e3).toBeCloseTo(0.184, 3);
  });
  it("Jönsson's fringes were just under a micrometre apart", () => {
    expect(matterFringeSpacing(JONSSON) * 1e6).toBeCloseTo(0.937, 3);
  });
  it("electrons follow each other far apart", () => {
    expect(electronGap(600, 1) / 1e6).toBeCloseTo(14.5, 1); // 14 500 km
    expect(electronGap(50e3, 1000) / 1e3).toBeCloseTo(123.7, 1); // 124 km
  });
});

describe("the film", () => {
  it("runs from nothing to 20 000 electrons, and back again by its inverse", () => {
    expect(labSeconds(0)).toBe(0);
    expect(labSeconds(FILM_SECONDS)).toBeCloseTo(FILM_LAB_SECONDS, 6);
    for (const n of NEBRASKA_FRAMES) expect(electronsDetected(labSeconds(filmTime(n)), false)).toBe(n);
  });
  it("one covered slit lets half the electrons through", () => {
    expect(electronsDetected(1000, true)).toBe(500);
  });
});

describe("one slit covered", () => {
  it("a dark place receives electrons only when a slit is covered", () => {
    expect(openPattern(fringe / 2, NEBRASKA, false)).toBeLessThan(1e-9);
    expect(openPattern(fringe / 2, NEBRASKA, true)).toBeGreaterThan(0.9);
    expect(openPattern(0, NEBRASKA, false)).toBeCloseTo(4, 12);
  });
});

describe("arrows", () => {
  it("agree with the phasors at every height", () => {
    for (const y of [0, 0.2e-6, 0.47e-6, 1.3e-6, 4.2e-6]) {
      const a = arrows(y, JONSSON);
      expect(a.added).toBeCloseTo(phasors(y, JONSSON).intensity, 9);
      expect(a.squaresAdded).toBeCloseTo(patternWithVisibility(y, JONSSON, 0), 9);
    }
  });
  it("one fringe out is one wavelength of path", () => {
    expect(pathDifference(matterFringeSpacing(JONSSON), JONSSON) / JONSSON.lambda).toBeCloseTo(1, 6);
  });
  it("wraps angles", () => {
    expect(wrapDegrees(2 * Math.PI + 0.5 * Math.PI)).toBeCloseTo(90, 9);
    expect(wrapDegrees(1.5 * Math.PI)).toBeCloseTo(-90, 9);
  });
});

describe("the eraser", () => {
  it("two groups add to the unsorted pattern at any visibility", () => {
    for (const V of [0, 0.4, 0.9, 1]) {
      for (const y of [0, 0.3 * fringe, 1.6 * fringe]) {
        expect(erasedGroup(y, NEBRASKA, V, "sum") + erasedGroup(y, NEBRASKA, V, "difference")).toBeCloseTo(
          patternWithVisibility(y, NEBRASKA, V), 12);
      }
    }
  });
  it("is the shared eraser pattern when the record was complete", () => {
    expect(erasedGroup(0.3 * fringe, NEBRASKA, 0, "sum")).toBeCloseTo(eraserPattern(0.3 * fringe, NEBRASKA, "plus"), 12);
    expect(erasedGroup(0.3 * fringe, NEBRASKA, 0, "difference")).toBeCloseTo(eraserPattern(0.3 * fringe, NEBRASKA, "minus"), 12);
  });
  it("puts hits on the middle fringe in the sum group, those half a fringe out in the other", () => {
    expect(sumGroupChance(0, NEBRASKA, 0)).toBeCloseTo(1, 12);
    expect(sumGroupChance(fringe / 2, NEBRASKA, 0)).toBeCloseTo(0, 9);
  });
});
