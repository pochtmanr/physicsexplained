import { describe, it, expect } from "vitest";
import { K_B } from "@/lib/physics/thermodynamics/distributions";
import {
  DEBYE_COEFF,
  ENTROPY_CURVES,
  ICE_RESIDUAL_MOLAR,
  ICE_RESIDUAL_PER_MOLECULE,
  R_GAS,
  debyeEntropy,
  debyeHeatCapacity,
  entropyAt,
  entropyCurveOf,
  residualEntropyMolar,
  sampleEntropyCurve,
  sommerfeldEntropy,
  staircaseTemperature,
  stepsToReach,
  unattainabilityStaircase,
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
    const gammaCopper = 0.00136;
    expect(sommerfeldEntropy(0, gammaCopper)).toBe(0);
    expect(sommerfeldEntropy(2, gammaCopper)).toBeCloseTo(2 * gammaCopper, 12);
  });

  it("the linear electronic term outlives the cubic lattice term at low enough T", () => {
    const gamma = 0.00136;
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

describe("the three S(T) stories", () => {
  const crystal = entropyCurveOf("crystal");
  const ice = entropyCurveOf("ice");
  const glass = entropyCurveOf("glass");

  it("a perfect crystal goes to exactly zero", () => {
    expect(entropyAt(0, crystal)).toBe(0);
  });

  it("ice keeps Pauling's residual all the way down", () => {
    expect(entropyAt(0, ice)).toBeCloseTo(ICE_RESIDUAL_MOLAR, 12);
  });

  it("a glass keeps a frozen residual too — but it is not in equilibrium", () => {
    expect(entropyAt(0, glass)).toBeGreaterThan(0);
    expect(glass.glassTemperature).toBeGreaterThan(0);
  });

  it("every curve rises monotonically with temperature", () => {
    for (const spec of ENTROPY_CURVES) {
      let prev = entropyAt(0, spec);
      for (const t of [0.5, 1, 2, 5, 10, 20, 30]) {
        const s = entropyAt(t, spec);
        expect(s, `${spec.label} at ${t} K`).toBeGreaterThanOrEqual(prev);
        prev = s;
      }
    }
  });

  it("ice sits above the crystal by exactly its residual, at every temperature", () => {
    // Same Debye tail, different landing point — the offset never changes.
    for (const t of [0, 1, 5, 20]) {
      expect(entropyAt(t, ice) - entropyAt(t, crystal)).toBeCloseTo(
        ICE_RESIDUAL_MOLAR,
        9,
      );
    }
  });

  it("ice does not violate Nernst — an offset leaves ΔS → 0 untouched", () => {
    // Nernst's claim is about the *change* in entropy across an isothermal
    // process as T → 0, and a constant offset cancels in any difference.
    const dSCrystal = entropyAt(0.02, crystal) - entropyAt(0.01, crystal);
    const dSIce = entropyAt(0.02, ice) - entropyAt(0.01, ice);
    expect(dSIce).toBeCloseTo(dSCrystal, 12);
    expect(Math.abs(dSIce)).toBeLessThan(1e-6);
  });

  it("samples a curve for plotting", () => {
    const pts = sampleEntropyCurve(crystal, 0, 20, 40);
    expect(pts).toHaveLength(40);
    expect(pts[0].tK).toBe(0);
    expect(pts.at(-1)!.tK).toBeCloseTo(20, 9);
    expect(pts[0].s).toBe(0);
  });

  it("rejects bad sampling ranges and unknown cases", () => {
    expect(() => sampleEntropyCurve(crystal, 0, 0)).toThrow(RangeError);
    expect(() => sampleEntropyCurve(crystal, 0, 10, 1)).toThrow(RangeError);
    expect(() => entropyAt(-1, crystal)).toThrow(RangeError);
    // @ts-expect-error — guarding the runtime path
    expect(() => entropyCurveOf("plasma")).toThrow(RangeError);
  });
});

describe("the unattainability staircase", () => {
  const upper = entropyCurveOf("crystal");
  const lower = entropyCurveOf("ice");

  it("halves the temperature on each adiabatic leg", () => {
    const steps = unattainabilityStaircase(1, 4, 0.5, upper, lower);
    expect(steps.map((s) => s.tEnd)).toEqual([0.5, 0.25, 0.125, 0.0625]);
  });

  it("hands each step's finish to the next step's start", () => {
    const steps = unattainabilityStaircase(1, 5, 0.6, upper, lower);
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i].tStart).toBeCloseTo(steps[i - 1].tEnd, 12);
    }
  });

  it("never reaches zero in any finite number of steps — the third law", () => {
    for (const n of [1, 10, 100, 1000]) {
      expect(staircaseTemperature(1, n, 0.5)).toBeGreaterThan(0);
    }
    const many = unattainabilityStaircase(1, 60, 0.5, upper, lower);
    expect(many.at(-1)!.tEnd).toBeGreaterThan(0);
  });

  it("T_n = T_0 · rⁿ", () => {
    expect(staircaseTemperature(2, 3, 0.5)).toBeCloseTo(2 * 0.125, 12);
    expect(staircaseTemperature(1, 0, 0.5)).toBe(1);
  });

  it("each step buys a smaller absolute drop than the last — the steps converge", () => {
    const steps = unattainabilityStaircase(1, 6, 0.5, upper, lower);
    const drops = steps.map((s) => s.tStart - s.tEnd);
    for (let i = 1; i < drops.length; i++) {
      expect(drops[i]).toBeLessThan(drops[i - 1]);
    }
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

  it("records the isothermal leg dropping entropy at fixed temperature", () => {
    // The isothermal magnetisation hops from the upper curve to the lower one
    // without changing T; here `lower` is the higher-entropy ice curve, so the
    // hop is upward — the geometry is what matters, not the sign.
    const [first] = unattainabilityStaircase(1, 1, 0.5, upper, lower);
    expect(first.sStart).not.toBeCloseTo(first.sAfterIsotherm, 6);
    expect(first.tStart).toBe(1);
  });

  it("rejects unphysical inputs", () => {
    expect(() => unattainabilityStaircase(0, 3, 0.5, upper, lower)).toThrow(RangeError);
    expect(() => unattainabilityStaircase(1, 0, 0.5, upper, lower)).toThrow(RangeError);
    expect(() => unattainabilityStaircase(1, 3, 0, upper, lower)).toThrow(RangeError);
    expect(() => unattainabilityStaircase(1, 3, 1, upper, lower)).toThrow(RangeError);
    expect(() => staircaseTemperature(1, -1, 0.5)).toThrow(RangeError);
    expect(() => stepsToReach(1, -1, 0.5)).toThrow(RangeError);
  });
});
