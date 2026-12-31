import { describe, it, expect } from "vitest";
import { K_B } from "@/lib/physics/thermodynamics/distributions";
import {
  DEBYE_COEFF,
  ICE_RESIDUAL_MOLAR,
  ICE_RESIDUAL_PER_MOLECULE,
  R_GAS,
  debyeEntropy,
  debyeHeatCapacity,
  residualEntropyMolar,
  sommerfeldEntropy,
  staircaseTemperature,
  stepsToReach,
} from "@/lib/physics/thermodynamics/third-law";

describe("residual entropy", () => {
  it("is exactly zero for a unique ground state — Planck's statement", () => {
    expect(residualEntropyMolar(1)).toBe(0);
  });

  it("reproduces Pauling's ice value, R ln(3/2) ≈ 3.37 J/(mol·K)", () => {
    expect(ICE_RESIDUAL_MOLAR).toBeCloseTo(R_GAS * Math.log(1.5), 12);
    expect(ICE_RESIDUAL_MOLAR).toBeCloseTo(3.371, 2);
    // Giauque and Stout measured 3.4 ± 0.2 J/(mol·K) in 1936.
    expect(Math.abs(ICE_RESIDUAL_MOLAR - 3.4)).toBeLessThan(0.2);
  });

  it("agrees per molecule and per mole", () => {
    expect(ICE_RESIDUAL_PER_MOLECULE).toBeCloseTo(K_B * Math.log(1.5), 30);
    expect(residualEntropyMolar(1.5)).toBeCloseTo(ICE_RESIDUAL_MOLAR, 12);
  });

  it("gives R ln 2 for carbon monoxide's two orientations", () => {
    const co = residualEntropyMolar(2);
    expect(co).toBeCloseTo(R_GAS * Math.LN2, 12);
    expect(co).toBeCloseTo(5.76, 2);
  });

  it("grows with degeneracy", () => {
    expect(residualEntropyMolar(1)).toBeLessThan(residualEntropyMolar(1.5));
    expect(residualEntropyMolar(1.5)).toBeLessThan(residualEntropyMolar(2));
  });

  it("rejects a degeneracy below 1 — fewer than one ground state is meaningless", () => {
    expect(() => residualEntropyMolar(0)).toThrow(RangeError);
    expect(() => residualEntropyMolar(0.5)).toThrow(RangeError);
  });
});

describe("vanishing heat capacity — why cooling gets harder near the floor", () => {
  it("follows the Debye T³ law", () => {
    const theta = 100;
    expect(debyeHeatCapacity(10, theta)).toBeCloseTo(
      DEBYE_COEFF * R_GAS * Math.pow(0.1, 3),
      9,
    );
    // Halving T cuts C_v by a factor of 8.
    expect(debyeHeatCapacity(5, theta) * 8).toBeCloseTo(
      debyeHeatCapacity(10, theta),
      9,
    );
  });

  it("vanishes at T = 0 — there is no heat left to remove", () => {
    expect(debyeHeatCapacity(0, 100)).toBe(0);
    expect(debyeEntropy(0, 100)).toBe(0);
  });

  it("gives S = C_v/3 for the T³ tail", () => {
    expect(debyeEntropy(10, 100)).toBeCloseTo(debyeHeatCapacity(10, 100) / 3, 12);
  });

  it("the Sommerfeld electronic term is linear and also vanishes", () => {
    const gammaCopper = 0.000695;
    expect(sommerfeldEntropy(0, gammaCopper)).toBe(0);
    expect(sommerfeldEntropy(2, gammaCopper)).toBeCloseTo(2 * gammaCopper, 12);
  });

  it("the linear electronic term outlives the cubic lattice term at low enough T", () => {
    const gamma = 0.000695;
    const theta = 343; // copper
    // At 1 K electrons dominate; by 20 K the lattice has taken over.
    expect(sommerfeldEntropy(1, gamma)).toBeGreaterThan(debyeEntropy(1, theta));
    expect(sommerfeldEntropy(20, gamma)).toBeLessThan(debyeEntropy(20, theta));
  });

  it("rejects unphysical inputs", () => {
    expect(() => debyeHeatCapacity(-1, 100)).toThrow(RangeError);
    expect(() => debyeHeatCapacity(1, 0)).toThrow(RangeError);
    expect(() => sommerfeldEntropy(-1, 1)).toThrow(RangeError);
    expect(() => sommerfeldEntropy(1, -1)).toThrow(RangeError);
  });
});

describe("the temperature after repeated steps", () => {
  it("never reaches zero in any finite number of steps — the third law", () => {
    for (const n of [1, 10, 100, 1000]) {
      expect(staircaseTemperature(1, n, 0.5)).toBeGreaterThan(0);
    }
  });

  it("T_n = T_0 · rⁿ", () => {
    expect(staircaseTemperature(2, 3, 0.5)).toBeCloseTo(2 * 0.125, 12);
    expect(staircaseTemperature(1, 0, 0.5)).toBe(1);
  });

  it("reaches any positive target in finitely many steps, and zero in none", () => {
    expect(stepsToReach(1, 0.5, 0.5)).toBe(1);
    expect(stepsToReach(1, 0.125, 0.5)).toBe(3);
    expect(Number.isFinite(stepsToReach(1, 1e-12, 0.5))).toBe(true);
    // The whole content of the law, in one assertion.
    expect(stepsToReach(1, 0, 0.5)).toBe(Infinity);
  });

  it("needs no steps for a target at or above where you started", () => {
    expect(stepsToReach(1, 1, 0.5)).toBe(0);
    expect(stepsToReach(1, 2, 0.5)).toBe(0);
  });

  it("rejects unphysical inputs", () => {
    expect(() => staircaseTemperature(1, -1, 0.5)).toThrow(RangeError);
    expect(() => stepsToReach(1, -1, 0.5)).toThrow(RangeError);
  });
});
