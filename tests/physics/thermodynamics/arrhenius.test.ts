import { describe, expect, it } from "vitest";
import {
  RATE_DATA,
  arrheniusSlope,
  fitArrhenius,
  lineThroughData,
  lnRate,
  speedUp,
  worstFactor,
} from "@/lib/physics/thermodynamics/arrhenius";
import { R_GAS } from "@/lib/physics/thermodynamics/ideal-gas";

describe("Arrhenius plot", () => {
  it("recovers the line that made exact data", () => {
    const line = { lnA: 25, Ea: 80_000 };
    const points = [280, 300, 330, 360].map((T) => ({ T, k: Math.exp(lnRate(line, T)) }));
    const fit = fitArrhenius(points);
    expect(fit.Ea).toBeCloseTo(80_000, 3);
    expect(fit.lnA).toBeCloseTo(25, 6);
    expect(worstFactor(points, fit)).toBeCloseTo(1, 9);
  });

  it("gives the published activation energies", () => {
    // OpenStax: 180 to 184 kJ/mol. Daniels and Johnston: 24,700 cal/mol = 103.3 kJ/mol.
    const hi = fitArrhenius(RATE_DATA.hydrogenIodide);
    const n2o5 = fitArrhenius(RATE_DATA.nitrogenPentoxide);
    expect(hi.Ea / 1000).toBeGreaterThan(180);
    expect(hi.Ea / 1000).toBeLessThan(188);
    expect(n2o5.Ea / 1000).toBeCloseTo(103.3, 0);
    expect(worstFactor(RATE_DATA.hydrogenIodide, hi)).toBeLessThan(1.15);
    expect(worstFactor(RATE_DATA.nitrogenPentoxide, n2o5)).toBeLessThan(1.15);
  });

  it("fits worse with any other activation energy", () => {
    const points = RATE_DATA.hydrogenIodide;
    const best = fitArrhenius(points);
    for (const Ea of [best.Ea - 30_000, best.Ea + 30_000]) {
      expect(worstFactor(points, lineThroughData(points, Ea))).toBeGreaterThan(worstFactor(points, best));
    }
  });

  it("turns a slope into a speed-up", () => {
    expect(arrheniusSlope(R_GAS * 1000)).toBeCloseTo(-1000, 9);
    expect(speedUp(0, 300, 310)).toBe(1);
    // The rule of thumb "twice as fast for 10 °C" belongs to about 53 kJ/mol near room temperature.
    expect(speedUp(52_900, 298.15, 308.15)).toBeCloseTo(2, 1);
  });
});
