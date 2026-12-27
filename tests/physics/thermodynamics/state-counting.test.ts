import { describe, expect, it } from "vitest";
import { macrostateProbability } from "@/lib/physics/thermodynamics/multiplicity";
import {
  COINS,
  TWO_BOX,
  bounced,
  gasAt,
  makeFreeGas,
  microstate,
  sampleCounts,
  samplesBy,
  tally,
  tallySpread,
} from "@/lib/physics/thermodynamics/state-counting";

describe("samples of N two-state objects", () => {
  it("counts the same microstate that it can show coin by coin", () => {
    for (const n of [10, 32, 50, 1000]) {
      const counts = sampleCounts(COINS.seed, n, 20);
      for (const i of [0, 7, 19]) {
        expect(microstate(COINS.seed, i, n).reduce((a, b) => a + b, 0)).toBe(counts[i]);
      }
    }
  });

  it("follows the binomial distribution, with one bin per k", () => {
    for (const n of [4, 10, 50]) {
      const bins = tally(sampleCounts(TWO_BOX.seed, n, 5000), n, 5000);
      expect(bins).toHaveLength(n + 1);
      expect(bins.reduce((a, b) => a + b, 0)).toBe(5000);
      bins.forEach((c, k) => {
        const p = macrostateProbability(n, k);
        expect(Math.abs(c / 5000 - p)).toBeLessThan(4.5 * Math.sqrt((p * (1 - p)) / 5000) + 1e-3);
      });
    }
  });

  it("has the spread √N/2 and no memory from one sample to the next", () => {
    for (const n of [10, 100, 500, 1000]) {
      const counts = Array.from(sampleCounts(COINS.seed, n, 5000));
      const spread = tallySpread(tally(counts, n, 5000));
      expect(Math.abs(spread / (Math.sqrt(n) / 2) - 1)).toBeLessThan(0.04);
      const mean = counts.reduce((a, b) => a + b, 0) / 5000;
      let lag = 0;
      for (let i = 1; i < 5000; i++) lag += (counts[i] - mean) * (counts[i - 1] - mean);
      expect(Math.abs(lag / 5000 / spread ** 2)).toBeLessThan(0.05);
    }
  });

  it("takes one sample first and all of them by the end", () => {
    expect(samplesBy(0, 12, 5000)).toBe(1);
    expect(samplesBy(6, 12, 5000)).toBe(71);
    expect(samplesBy(12, 12, 5000)).toBe(5000);
  });

  it("keeps the gas in its box", () => {
    expect(bounced(0.5, 1, 0.75)).toBeCloseTo(0.75);
    expect(bounced(0.5, -1, 0.75)).toBeCloseTo(0.25);
    for (const m of gasAt(makeFreeGas(500, 1), 16)) {
      expect(m.x).toBeGreaterThanOrEqual(0);
      expect(m.x).toBeLessThanOrEqual(1);
    }
  });
});
