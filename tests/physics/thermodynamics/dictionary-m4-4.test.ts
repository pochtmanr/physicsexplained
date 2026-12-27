import { describe, expect, it } from "vitest";
import {
  DIAL_RATES,
  DOOR,
  SETTLE,
  URN,
  closestAt,
  closestRecords,
  collisionsUntilLost,
  dialDistance,
  doorRun,
  errorGrowth,
  gasEntropyChange,
  hAboveLowest,
  log10AtMost,
  maxwellBins,
  maxwellShareBelow,
  meanReturn,
  settleRun,
  shareAfter,
  shareEntropy,
  shareIfOnlyNow,
  urnMeanReturn,
  urnRun,
  urnSides,
  urnStepAt,
} from "@/lib/physics/thermodynamics/dictionary-m4-4";

describe("Boltzmann's H", () => {
  it("compares with Maxwell's shares", () => {
    expect(maxwellBins().reduce((a, b) => a + b, 0)).toBeCloseTo(1, 8);
    expect(maxwellShareBelow(Math.sqrt(3))).toBeCloseTo(0.608, 3);
    expect(maxwellShareBelow(Math.SQRT2)).toBeCloseTo(0.428, 3);
    expect(hAboveLowest(maxwellBins())).toBeCloseTo(0, 8);
    const one = new Array(SETTLE.bins).fill(0);
    one[6] = 5;
    expect(hAboveLowest(one)).toBeCloseTo(-Math.log(maxwellBins()[6]), 12);
  });
  it("falls to a floor set by the number of molecules, and keeps both starts at one energy", () => {
    expect((SETTLE.slow ** 2 + SETTLE.fast ** 2) / 2).toBeCloseTo(3, 12);
    for (const start of ["one", "two"] as const) {
      const small = settleRun(200, start);
      const large = settleRun(20000, start);
      for (const run of [small, large]) {
        expect(run.counts.every((c) => c.reduce((a, b) => a + b, 0) === run.counts[0].reduce((a, b) => a + b, 0))).toBe(true);
        expect(run.h[0]).toBeGreaterThan(1.9);
        expect(run.settled).toBeLessThan(0.06);
        expect(Math.min(...run.h)).toBeGreaterThanOrEqual(0);
      }
      // Sampling alone leaves about (filled bins − 2)/2N.
      expect(small.settled).toBeGreaterThan(0.02);
      expect(large.settled).toBeLessThan(0.0012);
      expect(small.swing / large.swing).toBeGreaterThan(20);
      // Smooth on the way down with many molecules, with steps upwards with few.
      const rises = (h: number[]) => h.slice(1, 60).filter((v, i) => v > h[i]).length;
      expect(rises(large.h)).toBe(0);
      expect(rises(small.h)).toBeGreaterThan(0);
    }
    const run = settleRun(1000, "one");
    expect(run.h[60]).toBeLessThan(run.h[0] / 50);
  });
});

describe("an error in the reversal", () => {
  it("grows about 360 times per collision in air", () => {
    expect(errorGrowth()).toBeCloseTo(362, 0);
    expect([-3, -6, -14, -30, -100].map((e) => collisionsUntilLost(e))).toEqual([2, 3, 6, 12, 40]);
  });
});

describe("hands with no common beat", () => {
  it("come closest where two of them are equally far off", () => {
    const a = closestAt(3, 41);
    expect(a.distance).toBeCloseTo(5.7, 1);
    for (const dt of [-0.01, 0.01]) expect(dialDistance(3, a.time + dt)).toBeGreaterThan(a.distance);
  });
  it("set ever closer records", () => {
    const r = closestRecords(3, 10000);
    for (let i = 1; i < r.length; i++) expect(r[i].distance).toBeLessThan(r[i - 1].distance);
    expect(r.at(-1)!.distance).toBeLessThan(1.3);
    expect(r.at(-1)!.distance).toBeGreaterThan(0);
  });
  it("return as often as the share of the states says", () => {
    expect(meanReturn(1, 10)).toBe(1 / DIAL_RATES[0]);
    expect([2, 3, 4].map((n) => meanReturn(n, 10))).toEqual([
      expect.closeTo(7.46, 2), expect.closeTo(78.1, 1), expect.closeTo(913.8, 1),
    ]);
    for (const [n, e] of [[2, 30], [3, 20], [4, 30]]) {
      let visits = 0;
      const turns = 40000;
      for (let k = 1; k <= turns; k++) if (closestAt(n, k).distance < e) visits++;
      expect(turns / visits / meanReturn(n, e)).toBeCloseTo(1, 1);
    }
  });
});

describe("the Ehrenfests' balls", () => {
  it("come back once in 2^N steps, from the exact chain of states", () => {
    for (const n of [3, 6, 10]) {
      // h(k): mean steps from k balls in the first half until all N are there.
      // Going up one ball takes u(k) steps: u(k) = N/(N−k) + k/(N−k) · u(k−1).
      let up = 1;
      for (let k = 1; k < n; k++) up = n / (n - k) + (k / (n - k)) * up;
      expect(1 + up).toBeCloseTo(urnMeanReturn(n), 6);
    }
  });
  it("move one at a time, and the long run agrees with the rule", () => {
    const run = urnRun(6);
    for (let s = 1; s <= URN.steps; s++) expect(Math.abs(run.inFirst[s] - run.inFirst[s - 1])).toBe(1);
    expect(urnSides(run, 6, 777).filter(Boolean)).toHaveLength(run.inFirst[777]);
    expect(run.returns.every((s) => run.inFirst[s] === 6)).toBe(true);
    const long = urnRun(6, 400000);
    expect(400000 / long.returns.length / 64).toBeCloseTo(1, 1);
    expect(urnRun(10).returns).toHaveLength(8);
    expect(urnRun(12).returns).toHaveLength(1);
    expect(urnStepAt(0)).toBe(0);
    expect(urnStepAt(URN.duration)).toBe(URN.steps);
  });
});

describe("two pasts for one present", () => {
  it("mirrors the future without a special start", () => {
    const now = shareAfter(0.3);
    expect(now).toBeCloseTo(0.2256, 4);
    expect(shareIfOnlyNow(now, -0.18)).toBe(shareIfOnlyNow(now, 0.18));
    expect(shareIfOnlyNow(now, 0.18)).toBeCloseTo(shareAfter(0.48), 12);
    expect(shareEntropy(now)).toBeCloseTo(0.77, 2);
    expect(shareEntropy(shareIfOnlyNow(now, 0.18))).toBeCloseTo(0.8915, 3);
    expect(shareEntropy(shareAfter(0))).toBe(0);
    expect(shareEntropy(0.5)).toBe(1);
  });
  it("counts the luck each state needs", () => {
    expect(log10AtMost(100, 0)).toBeCloseTo(-30.1, 1);
    expect(log10AtMost(4, 1)).toBeCloseTo(Math.log10(5 / 16), 10);
    expect(10 ** -log10AtMost(100, 23)).toBeGreaterThan(3e7);
    expect(10 ** -log10AtMost(100, 23)).toBeLessThan(4e7);
  });
});

describe("the sorting door", () => {
  const energy = (r: ReturnType<typeof doorRun>, i: number) =>
    r.inA[i] * r.tempA[i] + (DOOR.molecules - r.inA[i]) * r.tempB[i];
  it("gives the entropy of a gas in two shares", () => {
    expect(gasEntropyChange(100, 1, 100, 1)).toBe(0);
    expect(gasEntropyChange(100, 0.5, 100, 1.5)).toBeCloseTo(100 * Math.log(0.75), 10);
    // All in one half: N ln 2 less.
    expect(gasEntropyChange(200, 1, 0, 0)).toBeCloseTo(-200 * Math.LN2, 10);
  });
  it("parts the temperatures with a demon, and keeps the energy", () => {
    const r = doorRun(Math.SQRT2, true);
    const end = r.frames.length - 1;
    expect(r.entropy[0]).toBeCloseTo(0, 9);
    expect(energy(r, end)).toBeCloseTo(energy(r, 0), 6);
    expect(300 * r.tempA[end]).toBeLessThan(200);
    expect(300 * r.tempB[end]).toBeGreaterThan(500);
    expect(r.entropy[end]).toBeLessThan(-50);
    expect(r.passed[end]).toBeLessThan(r.judged[end]);
    // One yes or no per molecule is worth at most ln 2.
    expect(-r.entropy[end]).toBeLessThan(r.judged[end] * Math.LN2);
  });
  it("leaves an open door without effect", () => {
    const r = doorRun(Math.SQRT2, false);
    expect(r.passed.at(-1)).toBe(r.judged.at(-1));
    expect(Math.max(...r.entropy)).toBeLessThan(1e-9);
    expect(Math.min(...r.entropy)).toBeGreaterThan(-8);
    for (const T of [...r.tempA, ...r.tempB]) expect(Math.abs(T - 1)).toBeLessThan(0.3);
  });
});
