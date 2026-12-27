import { describe, expect, it } from "vitest";
import {
  MIXING, areaUnder, bounce, engineAtShare, lostWork, makeDrifters, mixingState, released,
  slowRatio, spreadingEntropy, tsCycle, twoPathsLedger, TWO_PATHS,
} from "@/lib/physics/thermodynamics/entropy-figures";
import { entropyOfMixing } from "@/lib/physics/thermodynamics/entropy";

describe("lost work", () => {
  it("matches the standard engine: 1.67 J/K, 500 J lost by conduction, none by the ideal engine", () => {
    const direct = engineAtShare(1000, 600, 300, 0);
    expect(direct.work).toBe(0);
    expect(direct.dsTotal).toBeCloseTo(5 / 3, 10);
    expect(direct.lost).toBeCloseTo(500, 8);
    const ideal = engineAtShare(1000, 600, 300, 1);
    expect(ideal.work).toBeCloseTo(500, 8);
    expect(ideal.rejected).toBeCloseTo(500, 8);
    expect(ideal.dsTotal).toBeCloseTo(0, 10);
  });
  it("equals the work missing from the ideal engine, at every share and temperature", () => {
    for (const [h, c, s] of [[600, 300, 0.6], [900, 200, 0.3], [350, 340, 0.9]]) {
      const real = engineAtShare(1000, h, c, s);
      expect(real.lost).toBeCloseTo(engineAtShare(1000, h, c, 1).work - real.work, 8);
    }
    expect(engineAtShare(1000, 600, 300, 0.6).dsTotal).toBeCloseTo(0.667, 3);
    expect(() => lostWork(0, 1)).toThrow();
  });
});

describe("two paths", () => {
  it("gives 7.62 J/K and 2286 J for 10 to 25 L, and 5.76 J/K for a doubling", () => {
    const a = twoPathsLedger(2.5);
    expect(a.gas).toBeCloseTo(7.62, 2);
    expect(a.work).toBeCloseTo(2286, 0);
    expect(a.surroundingsSlow).toBeCloseTo(-a.gas, 12);
    expect(twoPathsLedger(2).gas).toBeCloseTo(5.76, 2);
    expect(twoPathsLedger(1).gas).toBe(0);
  });
  it("moves the piston from the start to the end", () => {
    expect(slowRatio(2.5, 0)).toBe(1);
    expect(slowRatio(2.5, TWO_PATHS.duration)).toBe(2.5);
  });
});

describe("particles", () => {
  it("bounce between the walls and keep going when released", () => {
    expect(bounce(0.5, 1, 1, 0, 1).x).toBeCloseTo(0.5, 12);
    expect(bounce(0.5, 1, 0.7, 0, 1)).toEqual({ x: expect.closeTo(0.8, 12), v: -1 });
    expect(released(0.2, 0.1, 1, 1, 0, 0.5, 0, 1)).toBeCloseTo(0.3, 12);
    expect(released(0.2, 0.1, 5, 1, 0, 0.5, 0, 1)).toBeCloseTo(0.7, 12);
  });
});

describe("mixing", () => {
  it("is the binary entropy of the fractions for equal volumes", () => {
    const f = 0.8;
    expect(spreadingEntropy(1, f, 0.5) / 8.314462618).toBeCloseTo(-f * Math.log(f) - (1 - f) * Math.log(1 - f), 12);
    expect(spreadingEntropy(1, 1, 0.3)).toBeCloseTo(0, 12);
  });
  it("ends at the entropy of mixing, 11.5 J/K for 1 + 1 mol", () => {
    for (const x of [0.1, 0.5, 0.8]) {
      const end = spreadingEntropy(2 * x, x, x) + spreadingEntropy(2 - 2 * x, 1 - x, 1 - x);
      expect(end).toBeCloseTo(entropyOfMixing({ nA: 2 * x, nB: 2 - 2 * x }), 10);
    }
    expect(entropyOfMixing({ nA: 1, nB: 1 })).toBeCloseTo(11.53, 2);
  });
  it("starts at zero, ends within 3 % of the limit and stays at zero for one gas", () => {
    for (const x of [0.1, 0.5, 0.9]) {
      const a = makeDrifters(Math.round(MIXING.particles * x), 11);
      const b = makeDrifters(Math.round(MIXING.particles * (1 - x)), 29);
      const limit = entropyOfMixing({ nA: 2 * x, nB: 2 - 2 * x });
      expect(mixingState(a, b, x, 0, true).ds).toBeCloseTo(0, 10);
      const end = mixingState(a, b, x, MIXING.duration, true).ds;
      expect(end).toBeGreaterThan(0.97 * limit);
      expect(end).toBeLessThanOrEqual(limit + 1e-9);
      expect(mixingState(a, b, x, MIXING.duration, false).ds).toBe(0);
    }
  });
});

describe("cycles in the T–S plane", () => {
  it("gives the standard Carnot engine and smaller loops for the others", () => {
    const c = tsCycle("carnot", 600, 300, 5 / 3);
    expect([c.heatIn, c.heatOut, c.work, c.efficiency].map((v) => +v.toFixed(6))).toEqual([1000, 500, 500, 0.5]);
    const o = tsCycle("otto", 600, 300, 5 / 3);
    const d = tsCycle("diesel", 600, 300, 5 / 3);
    expect(o.efficiency).toBeCloseTo(0.347, 3);
    expect(d.efficiency).toBeCloseTo(0.37, 2);
    // Otto: one minus the ratio of the temperatures before and after compression.
    expect(o.efficiency).toBeCloseTo(1 - 300 / o.corners[1].t, 10);
    expect(o.work).toBeLessThan(d.work);
    expect(d.work).toBeLessThan(c.work);
  });
  it("has areas equal to the heats, at the ends of every slider", () => {
    for (const kind of ["carnot", "otto", "diesel"] as const)
      for (const h of [500, 900]) for (const cold of [250, 340]) for (const ds of [0.5, 2.3]) {
        const c = tsCycle(kind, h, cold, ds);
        expect(areaUnder(c.heating) / c.heatIn).toBeCloseTo(1, 3);
        expect(-areaUnder(c.cooling) / c.heatOut).toBeCloseTo(1, 3);
        expect(c.efficiency).toBeLessThanOrEqual(1 - cold / h + 1e-12);
      }
    expect(() => tsCycle("otto", 400, 350, 2.3)).toThrow();
  });
});
