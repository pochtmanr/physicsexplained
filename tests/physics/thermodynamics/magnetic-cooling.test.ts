import { describe, expect, it } from "vitest";
import {
  BATH,
  CHROME_ALUM,
  FULL_ENTROPY,
  RUN_SECONDS,
  STEP_ENDS,
  coldCapacity,
  coolingCycle,
  coolingState,
  entropyAtRatio,
  isolatedTemperature,
  levelShares,
  ratioForEntropy,
  spinEntropy,
} from "@/lib/physics/thermodynamics/magnetic-cooling";

describe("spin entropy", () => {
  it("matches Shirron's curves for chrome alum", () => {
    // Fig. 3: about 0.43 R at 1.3 K and 2 T; 0.89 R at 50 mK with no field.
    expect(spinEntropy(2, 1.3)).toBeCloseTo(0.43, 2);
    expect(spinEntropy(0, 0.05)).toBeCloseTo(0.89, 2);
    // Fig. 4: 0.0864 J at 50 mK from 2 T takes a little under half a mole.
    expect(0.0864 / coldCapacity(1.3, 2, 0.05)).toBeCloseTo(0.45, 1);
  });

  it("runs from ln 4 when hot to zero when cold", () => {
    expect(spinEntropy(0, 100)).toBeCloseTo(Math.log(4), 4);
    expect(FULL_ENTROPY).toBeCloseTo(1.386, 3);
    expect(spinEntropy(4, 0.05)).toBeLessThan(1e-6);
    for (let r = 0.1; r < 5; r += 0.1) expect(entropyAtRatio(r + 0.1)).toBeLessThan(entropyAtRatio(r));
  });

  it("is the entropy of the level shares", () => {
    for (const ratio of [0.2, 1, 1.54, 4]) {
      const p = levelShares(ratio);
      expect(p.reduce((a, c) => a + c, 0)).toBeCloseTo(1, 12);
      expect(-p.reduce((a, c) => a + c * Math.log(c), 0)).toBeCloseTo(entropyAtRatio(ratio), 9);
    }
  });

  it("can be inverted", () => {
    for (const s of [0.1, 0.43, 0.9, 1.3]) expect(entropyAtRatio(ratioForEntropy(s))).toBeCloseTo(s, 9);
  });
});

describe("the cycle", () => {
  it("keeps the entropy while isolated", () => {
    const T = isolatedTemperature(1.3, 2, 0.5);
    expect(spinEntropy(0.5, T)).toBeCloseTo(spinEntropy(2, 1.3), 10);
  });

  it("ends near b/B of the starting temperature", () => {
    const c = coolingCycle(1.3, 2);
    expect(c.finalTemperature).toBeCloseTo(0.0266, 4);
    expect(c.finalTemperature / 1.3).toBeCloseTo(CHROME_ALUM.neighbourField / 2, 4);
    expect(c.heatToBath).toBeCloseTo(8.314 * 1.3 * (c.startEntropy - c.alignedEntropy), 2);
  });
});

describe("the run of a refrigerator", () => {
  it("has no jumps", () => {
    for (const forget of [false, true]) {
      let last = coolingState(0, 2, 0.05, forget);
      for (let t = 0.01; t <= RUN_SECONDS; t += 0.01) {
        const now = coolingState(t, 2, 0.05, forget);
        expect(Math.abs(now.field - last.field)).toBeLessThan(0.02);
        expect(Math.abs(now.temperature - last.temperature)).toBeLessThan(0.01);
        last = now;
      }
    }
  });

  it("goes down to the wanted temperature and holds it", () => {
    for (const [peak, hold] of [[2, 0.05], [1.4, 0.04], [4, 0.3]] as const) {
      expect(coolingState(STEP_ENDS.lower, peak, hold).temperature).toBeCloseTo(hold, 6);
      expect(coolingState(14, peak, hold).temperature).toBeCloseTo(hold, 6);
      expect(coolingState(STEP_ENDS.hold - 1e-6, peak, hold).field).toBeLessThan(0.01);
    }
    expect(coolingState(RUN_SECONDS, 2, 0.05).temperature).toBeGreaterThan(0.06);
  });

  it("does not cool if the switch stays closed", () => {
    expect(coolingState(STEP_ENDS.lower, 2, 0.05, true).temperature).toBe(BATH);
    expect(coolingState(RUN_SECONDS, 2, 0.05, true).entropy).toBeCloseTo(FULL_ENTROPY, 2);
  });
});
