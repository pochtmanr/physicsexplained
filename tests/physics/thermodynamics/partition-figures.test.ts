import { describe, expect, it } from "vitest";
import {
  argonCells,
  schottky,
  schottkyPeak,
  stairTerms,
  stairTotal,
  thermalEnergyMeV,
  thermoFromZ,
} from "@/lib/physics/thermodynamics/partition-figures";

describe("FIG.21a, the terms of Z end to end", () => {
  it("has k_BT = 25.9 meV at 300 K", () => {
    expect(thermalEnergyMeV(300)).toBeCloseTo(25.852, 2);
  });

  it("starts with exactly 1 and joins every term to the one before", () => {
    const terms = stairTerms(25, 300, 500);
    expect(terms).toHaveLength(21);
    expect(terms[0]).toEqual({ energy: 0, weight: 1, from: 0, to: 1 });
    expect(terms[1].weight).toBeCloseTo(0.3802, 3);
    for (let i = 1; i < terms.length; i++) expect(terms[i].from).toBe(terms[i - 1].to);
  });

  it("reaches the closed form, with under 1 % beyond the top at the worst setting", () => {
    expect(stairTotal(25, 300)).toBeCloseTo(1.6135, 3);
    expect(stairTotal(25, 1200)).toBeCloseTo(4.656, 2);
    expect(stairTotal(200, 300)).toBeCloseTo(1.00044, 4);
    expect(stairTotal(10, 1200)).toBeCloseTo(10.849, 2);
    for (const [e, T] of [[10, 100], [10, 1200], [200, 100], [200, 1200], [25, 300]]) {
      const terms = stairTerms(e, T, 500);
      const share = terms[terms.length - 1].to / stairTotal(e, T);
      expect(share).toBeGreaterThan(0.99);
      expect(share).toBeLessThanOrEqual(1 + 1e-12);
    }
  });
});

describe("FIG.21b, the hump", () => {
  it("peaks at k_BT = 0.42 ε with 0.44 k_B", () => {
    const { tau, height } = schottkyPeak();
    expect(tau).toBeCloseTo(0.4168, 4);
    expect(height).toBeCloseTo(0.4392, 4);
    expect(schottky(tau * 0.99)).toBeLessThan(height);
    expect(schottky(tau * 1.01)).toBeLessThan(height);
  });

  it("vanishes when cold and falls as 1/(4τ²) when hot", () => {
    expect(schottky(0.001)).toBe(0);
    expect(schottky(50) * 4 * 50 ** 2).toBeCloseTo(1, 3);
  });

  it("gives the extra heat capacity of nitric oxide", () => {
    // Splitting 119.73 cm⁻¹ = 172.26 K (NIST). JANAF at 200 K: NO 30.420, N₂ 29.107 J/(mol·K).
    expect(schottky(200 / 172.26) * 8.314462618).toBeCloseTo(1.288, 2);
    expect(Math.abs(schottky(200 / 172.26) * 8.314462618 - (30.42 - 29.107))).toBeLessThan(0.03);
  });
});

describe("FIG.21c, everything from ln Z", () => {
  it.each([0.05, 0.42, 1, 3])("two levels at k_BT = %s ε", (tau) => {
    const e = Math.exp(-1 / tau);
    const v = thermoFromZ("twoLevel", tau);
    expect(v.Z).toBeCloseTo(1 + e, 10);
    expect(v.E).toBeCloseTo(e / (1 + e), 6);
    expect(v.C).toBeCloseTo(schottky(tau), 5);
    expect(v.F).toBeCloseTo(v.E - tau * v.S, 8);
  });

  it.each([0.05, 0.3, 1, 3])("oscillator at k_BT = %s ε", (tau) => {
    const x = 1 / tau;
    const v = thermoFromZ("oscillator", tau);
    expect(v.Z).toBeCloseTo(1 / (1 - Math.exp(-x)), 8);
    expect(v.E).toBeCloseTo(1 / Math.expm1(x), 6);
    expect(v.C).toBeCloseTo((x * x * Math.exp(x)) / Math.expm1(x) ** 2, 5);
  });

  it("two levels: entropy goes to ln 2; oscillator: heat capacity goes to 1", () => {
    expect(thermoFromZ("twoLevel", 100).S).toBeCloseTo(Math.LN2, 4);
    expect(thermoFromZ("oscillator", 30).C).toBeCloseTo(1, 3);
  });

  it("argon at 298.15 K and 1 bar: 154.8 J/(mol·K), and 3/2 R at every temperature", () => {
    const v = thermoFromZ("argon", 298.15);
    expect(argonCells(298.15) / 1e7).toBeCloseTo(1.0056, 3);
    expect(v.S).toBeCloseTo(154.846, 2);
    expect(v.E).toBeCloseTo(3.7185, 3);
    expect(v.F).toBeCloseTo(3.7185 - 298.15 * 0.154846, 2);
    for (const T of [100, 300, 600]) expect(thermoFromZ("argon", T).C).toBeCloseTo(12.472, 3);
  });
});
