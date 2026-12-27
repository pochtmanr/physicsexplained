import { describe, expect, it } from "vitest";
import {
  COPIES, argonPart, averageOverCopies, averageOverTime, copiesRun, countBits, doublingFactor, gravityShare,
  joinBodies, moleculesInBall, shareHolding, shareInHugeSolid, solidStates, statesOfSolid, surfaceShare,
} from "@/lib/physics/thermodynamics/dictionary-m4-2";

describe("copies of one system", () => {
  const open = copiesRun(true);
  const closed = copiesRun(false);
  it("start alike whether the wall is open or closed", () => {
    expect(open.map((p) => p[0])).toEqual(closed.map((p) => p[0]));
    expect(open).toHaveLength(COPIES.max);
  });
  it("agree in both averages when the wall is open", () => {
    const over = averageOverCopies(open, COPIES.max);
    // Four standard errors: 1.41/√60 for the copies, correlated in time for one copy.
    for (const m of over) expect(Math.abs(m - 4)).toBeLessThan(4 * (Math.sqrt(2) / Math.sqrt(60)));
    const ends = open.map((p) => averageOverTime(p).at(-1)!);
    const spread = Math.sqrt(ends.reduce((s, e) => s + (e - 4) ** 2, 0) / ends.length);
    expect(spread).toBeGreaterThan(0.15);
    expect(spread).toBeLessThan(0.4); // theory: √(2·2/(2·1.5)/20) = 0.26
  });
  it("disagree when the wall is closed", () => {
    for (const p of closed) expect(averageOverTime(p).at(-1)).toBe(countBits(p[0]));
    expect(countBits(closed[0][0])).not.toBe(4);
    expect(Math.abs(averageOverCopies(closed, 60)[0] - 4)).toBeLessThan(0.4);
  });
});

describe("states of a small solid", () => {
  it("lists every state once, sorted by the first oscillator", () => {
    const states = statesOfSolid(4, 6);
    expect(states).toHaveLength(84);
    expect(new Set(states.map(String)).size).toBe(84);
    for (const s of states) expect(s.reduce((a, b) => a + b, 0)).toBe(6);
    for (let i = 1; i < states.length; i++) expect(states[i][0]).toBeGreaterThanOrEqual(states[i - 1][0]);
  });
  it("gives the share of states that leaves n quanta on one oscillator", () => {
    for (const [N, q] of [[2, 3], [3, 5], [4, 6]] as const) {
      const states = statesOfSolid(N, q);
      let mean = 0;
      for (let n = 0; n <= q; n++) {
        expect(shareHolding(N, q, n)).toBeCloseTo(states.filter((s) => s[N - 1] === n).length / states.length, 12);
        mean += n * shareHolding(N, q, n);
      }
      expect(mean).toBeCloseTo(q / N, 12);
    }
    expect([0, 1, 2, 3, 4, 5, 6].map((n) => shareHolding(4, 6, n) * 84).map(Math.round)).toEqual([28, 21, 15, 10, 6, 3, 1]);
  });
  it("nearly halves with each quantum in a solid of 50 with 50", () => {
    expect(shareHolding(50, 50, 0)).toBeCloseTo(0.495, 3);
    expect(shareHolding(50, 50, 1) / shareHolding(50, 50, 0)).toBeCloseTo(0.51, 2);
    expect(solidStates(50, 50)).toBeGreaterThan(5e28);
    for (const n of [0, 1, 2]) expect(Math.abs(shareHolding(200, 200, n) - shareInHugeSolid(1, n))).toBeLessThan(0.003);
  });
});

describe("two parts of one gas", () => {
  it("adds the extensive quantities and keeps the others", () => {
    const [a, b, both] = [argonPart(1), argonPart(2), argonPart(3)];
    for (const k of ["mass", "volume", "energy", "heatCapacity", "entropy"] as const) expect(a[k] + b[k]).toBeCloseTo(both[k], 6);
    for (const k of ["temperature", "pressure", "density"] as const) expect(both[k]).toBeCloseTo(a[k], 10);
    expect(a.entropy).toBeCloseTo(154.8 + 20.786 * Math.log(300 / 298.15), 0);
    expect(a.volume).toBeCloseTo(24.94, 2);
    expect(a.density).toBeCloseTo(1.602, 3);
  });
});

describe("a ball of water", () => {
  it("has a surface that matters when small and gravity that matters when large", () => {
    expect(surfaceShare(1e-9)).toBeCloseTo(0.0887, 4);
    expect(surfaceShare(1e-6)).toBeCloseTo(8.87e-5, 7);
    expect(gravityShare(3.82e6)).toBeCloseTo(1, 2);
    const r = 10.9;
    expect(surfaceShare(r) / gravityShare(r)).toBeCloseTo(1, 1);
    expect(surfaceShare(r)).toBeLessThan(1e-11);
  });
  it("doubles its energy with its amount only in between", () => {
    expect(doublingFactor(1e-9)).toBeCloseTo(2.04, 2);
    expect(doublingFactor(1e-3)).toBeCloseTo(2, 6);
    expect(doublingFactor(1e7)).toBeGreaterThan(3);
    expect(moleculesInBall(1e-9)).toBeCloseTo(139.6, 0);
  });
});

describe("two bodies counted as one", () => {
  it("weights each by the right size", () => {
    expect(joinBodies("temperature", 1, 1).value).toBeCloseTo(25.05, 2);
    expect(joinBodies("temperature", 1, 1).plainMean).toBe(50);
    expect(joinBodies("density", 1, 1).value).toBeCloseTo(4.055, 3);
    expect(joinBodies("pressure", 3, 1).value).toBeCloseTo(2, 12);
  });
});
