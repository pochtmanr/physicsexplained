import { describe, expect, it } from "vitest";
import {
  ENTROPY_PAIRS,
  FLAT_ICE_WAYS,
  FORBIDDEN_GAP,
  STAIR_START,
  allowedSheet,
  debyeS,
  einsteinS,
  electronLatticeCrossover,
  entropyOfWays,
  leastWorkToZero,
  movedProton,
  obeying,
  sheetCounts,
  staircase,
  stepRatio,
  stepsDownTo,
  strongFieldEntropy,
  thrownSheet,
  weakFieldEntropy,
} from "@/lib/physics/thermodynamics/third-law-figures";
import { DEBYE_COEFF } from "@/lib/physics/thermodynamics/third-law";

describe("two states of one substance", () => {
  it.each(Object.values(ENTROPY_PAIRS).map((p) => [p.id, p] as const))("%s: curves pass the tabulated points", (_id, p) => {
    for (const [T, S] of p.firstPoints) expect(Math.abs(p.first(T) - S)).toBeLessThan(0.02);
    for (const [T, S] of p.secondPoints) expect(Math.abs(p.second(T) - S)).toBeLessThan(0.04);
  });

  it("sulphur's crystals meet, a glass keeps 4.594 and the classical solid has no floor", () => {
    const { sulphur, silica, classical } = ENTROPY_PAIRS;
    expect(sulphur.second(1) - sulphur.first(1)).toBeLessThan(1e-3);
    expect(sulphur.second(368.3) - sulphur.first(368.3)).toBeCloseTo(1.09, 2);
    expect(silica.second(0) - silica.first(0)).toBeCloseTo(4.594, 6);
    expect(classical.second(1)).toBeCloseTo(-109, 0);
    expect(classical.second(0)).toBe(-Infinity);
  });

  it("the entropy functions have their limits: T³ when cold, 3R ln T when warm", () => {
    expect(debyeS(0.02) / 0.02 ** 3).toBeCloseTo((DEBYE_COEFF / 9), 2);
    expect(debyeS(20) - debyeS(10)).toBeCloseTo(Math.LN2, 3);
    expect(einsteinS(1, 20) - einsteinS(1, 10)).toBeCloseTo(Math.LN2, 2);
  });
});

it("cooling copper from room temperature to zero needs only finite work", () => {
  expect(leastWorkToZero(298.15, 33.164, 5007)).toBeCloseTo(4881, 0);
});

it("electrons overtake the lattice of copper below 3.8 K", () => {
  expect(electronLatticeCrossover(0.000695, 343)).toBeCloseTo(3.8, 1);
});

describe("the staircase", () => {
  it("keeps the ratio that follows from the two fields, and lands on the curves", () => {
    const stairs = staircase(0.1, 6);
    expect(stairs).toHaveLength(6);
    expect(stepRatio(0.1)).toBeCloseTo(0.041 / Math.hypot(0.1, 0.041), 12);
    for (const s of stairs) {
      expect(s.to / s.from).toBeCloseTo(stepRatio(0.1), 12);
      expect(weakFieldEntropy(s.to)).toBeCloseTo(strongFieldEntropy(s.from, 0.1), 9);
      expect(s.to).toBeGreaterThan(0);
    }
  });

  it("reaches zero in two steps when the curves end apart", () => {
    const stairs = staircase(0.1, 6, FORBIDDEN_GAP);
    expect(stairs).toHaveLength(2);
    expect(stairs[1].to).toBe(0);
    expect(weakFieldEntropy(stairs[0].to, FORBIDDEN_GAP)).toBeCloseTo(stairs[0].low, 6);
  });

  it("counts steps", () => {
    expect(stepsDownTo(1e-6, 0.1)).toBe(12);
    expect(stepsDownTo(1e-6, 0.25)).toBe(7);
    expect(STAIR_START * stepRatio(0.1) ** 12).toBeLessThan(1e-6);
    expect(STAIR_START * stepRatio(0.1) ** 11).toBeGreaterThan(1e-6);
  });
});

describe("proton arrangements", () => {
  it("counts them as brute force does on the smallest sheet", () => {
    let ways = 0;
    for (let code = 0; code < 1 << 18; code++) {
      const near = Array.from({ length: 18 }, (_, i) => ((code >> i) & 1) === 1);
      if (obeying({ columns: 3, rows: 3, near }) === 9) ways++;
    }
    expect(ways).toBe(148);
    expect(sheetCounts()[0].allowed).toBe(148);
  });

  it("comes down towards Lieb's value, above Pauling's", () => {
    const ways = sheetCounts().map((c) => c.ways);
    for (let i = 1; i < ways.length; i++) expect(ways[i]).toBeLessThan(ways[i - 1]);
    expect(ways.at(-1)).toBeGreaterThan(FLAT_ICE_WAYS);
    expect(FLAT_ICE_WAYS).toBeCloseTo(1.5396, 4);
    expect(sheetCounts().at(-1)!.allowed).toBe(16448400);
    expect(entropyOfWays(1.5)).toBeCloseTo(3.371, 3);
  });

  it("keeps the rule in drawn arrangements, breaks two molecules by moving one proton, and keeps 6 in 16 by chance", () => {
    const sheet = allowedSheet(5, 4, 3);
    expect(obeying(sheet)).toBe(20);
    expect(obeying(movedProton(sheet, 7))).toBe(18);
    let good = 0;
    for (let seed = 0; seed < 400; seed++) good += obeying(thrownSheet(6, 6, seed));
    expect(good / (400 * 36)).toBeCloseTo(0.375, 1);
  });
});
