import { describe, expect, it } from "vitest";
import {
  BLOCK_AGREEMENT, CUBIC_KC, NEMATIC_MELTING, SQUARE_FIXED_POINT, SQUARE_GROWTH, blockSequence, blockSpins, clusterSweep, copperShare,
  correlationSample, couplingPath, criticalShare, cubicMagnetisation, decayAmplitude, equilibriumSquare, fluidOrder, FLUID_ORDER, halveSpins, kelvinsForReach,
  meanFieldMagnetisation, neighbourAgreement, nematicOrder, planarDecay, reachAbove, repeatedAnswers, selfConsistent, squareOrder, strengthTemperature,
} from "@/lib/physics/thermodynamics/dictionary-m7-3";
import { TC_2D, onsagerMagnetization } from "@/lib/physics/thermodynamics/ising";
import { squareCorrelationLength } from "@/lib/physics/thermodynamics/ising-figures";
import { createRng } from "@/lib/physics/thermodynamics/random";

const mean = (list: ArrayLike<number>) => Array.from(list).reduce((a, b) => a + b, 0) / list.length;

describe("clusters keep the Boltzmann distribution", () => {
  it("gives Onsager's magnetisation at T = 2", () => {
    const spins = equilibriumSquare(48, 2, 5, 50);
    const rng = createRng(6);
    let sum = 0;
    for (let i = 0; i < 300; i++) {
      clusterSweep(spins, 48, 2, rng);
      sum += Math.abs(mean(spins)) / 300;
    }
    expect(sum).toBeCloseTo(onsagerMagnetization(2), 2);
  });
  it("gives the exact energy at T_c: neighbours agree in (1 + 1/√2)/2 of the pairs", () => {
    const spins = equilibriumSquare(96, TC_2D, 7, 50);
    const rng = createRng(8);
    let sum = 0;
    for (let i = 0; i < 300; i++) {
      clusterSweep(spins, 96, TC_2D, rng);
      sum += neighbourAgreement(spins, 96) / 300;
    }
    expect(Math.abs(sum - (1 + Math.SQRT1_2) / 2)).toBeLessThan(0.006);
  });
});

describe("blocks", () => {
  it("follow the majority", () => {
    expect([...blockSpins([1, 1, 1, 1, 1, -1, -1, -1, -1], 3)]).toEqual([1]);
    expect(() => blockSpins([1], 1)).toThrow(RangeError);
  });
  it("agree with the stored means", () => {
    for (const which of ["below", "critical", "above"] as const) {
      const sums = [0, 0, 0, 0];
      for (let seed = 1; seed <= 12; seed++) blockSequence(which, seed).forEach((s, i) => (sums[i] += neighbourAgreement(s, 243 / 3 ** i) / 12));
      sums.forEach((v, i) => expect(Math.abs(v - BLOCK_AGREEMENT[which][i]), `${which} ${i}`).toBeLessThan([0.006, 0.012, 0.03, 0.07][i]));
    }
  });
});

describe("half the spins summed over", () => {
  it("is exact for the chain: tanh K′ = tanh²K, and has no fixed point between", () => {
    const K = 0.7;
    expect(Math.atanh(halveSpins("chain", Math.tanh(K)))).toBeCloseTo(0.5 * Math.log(Math.cosh(2 * K)), 12);
    for (let v = 0.05; v < 1; v += 0.05) expect(halveSpins("chain", v)).toBeLessThan(v);
  });
  it("is Migdal's and Kadanoff's rule for the square lattice", () => {
    const K = 0.4;
    expect(Math.atanh(halveSpins("square", Math.tanh(K)))).toBeCloseTo(0.5 * Math.log(Math.cosh(4 * K)), 12);
    // Published fixed point K* = 0.3047; T* = 3.28.
    expect(Math.atanh(SQUARE_FIXED_POINT)).toBeCloseTo(0.3047, 4);
    expect(strengthTemperature(SQUARE_FIXED_POINT)).toBeCloseTo(3.28, 2);
    const d = 1e-6;
    expect((halveSpins("square", SQUARE_FIXED_POINT + d) - SQUARE_FIXED_POINT) / d).toBeCloseTo(SQUARE_GROWTH, 4);
    expect(Math.log(2) / Math.log(SQUARE_GROWTH)).toBeCloseTo(1.338, 3);
  });
  it("sends starts on either side of the fixed point apart", () => {
    expect(strengthTemperature(couplingPath("square", 3.2, 8)[8])).toBeCloseTo(0.99, 2);
    expect(strengthTemperature(couplingPath("square", 3.4, 8)[8])).toBeCloseTo(72.7, 1);
  });
});

describe("order parameters", () => {
  it("copper is half of a perfect alloy, and of one with every atom misplaced", () => {
    expect(copperShare(new Int8Array(64).fill(1), 8)).toBe(0.5);
    expect(copperShare(new Int8Array(64).fill(-1), 8)).toBe(0.5);
  });
  it("the fluid passes through the NIST points and vanishes at T_c", () => {
    for (const [x, y] of FLUID_ORDER) expect(fluidOrder(x)).toBeCloseTo(y, 9);
    expect(fluidOrder(1)).toBe(0);
    expect(fluidOrder(0.95)).toBeCloseTo(0.661, 3);
    expect(squareOrder(0.95)).toBeCloseTo(0.831, 3);
  });
  it("the liquid crystal jumps from 0.429, at k_BT = 0.2202 U", () => {
    expect(NEMATIC_MELTING.order).toBeCloseTo(0.429, 3);
    expect(NEMATIC_MELTING.temperature).toBeCloseTo(0.2202, 4);
    expect(nematicOrder(1)).toBeCloseTo(0.429, 3);
    expect(nematicOrder(1.0001)).toBe(0);
    expect(nematicOrder(0.5)).toBeCloseTo(0.866, 3);
  });
});

describe("mean-field theory", () => {
  it("solves m = tanh(m/τ)", () => {
    const m = meanFieldMagnetisation(0.8);
    expect(m).toBeCloseTo(0.7104, 4);
    expect(Math.tanh(m / 0.8)).toBeCloseTo(m, 10);
    // Close to T_c: m ≈ √(3(1 − τ)).
    expect(meanFieldMagnetisation(0.9999) / Math.sqrt(3e-4)).toBeCloseTo(1, 3);
    expect(meanFieldMagnetisation(1)).toBe(0);
  });
  it("finds three solutions or one, and the staircase ends in one of them", () => {
    expect(selfConsistent(0.8)).toHaveLength(3);
    expect(selfConsistent(1.2)).toEqual([0]);
    expect(selfConsistent(0.8, 0.05)).toHaveLength(3);
    expect(selfConsistent(0.8, 0.1)).toHaveLength(1);
    expect(repeatedAnswers(-0.6, 0.8, 0.1, 400)[400]).toBeCloseTo(0.816, 3);
  });
  it("gives a critical temperature that is too high", () => {
    expect(criticalShare("chain")).toBe(0);
    expect(criticalShare("square")).toBeCloseTo(0.567, 3);
    expect(criticalShare("cubic")).toBeCloseTo(0.752, 3);
  });
  it("the cubic curve has no visible seam and falls steadily", () => {
    const seam = (1 - 0.38) / CUBIC_KC;
    expect(Math.abs(cubicMagnetisation(seam + 1e-9) - cubicMagnetisation(seam - 1e-9))).toBeLessThan(0.0012);
    for (let T = 0.5; T < 4.5; T += 0.05) expect(cubicMagnetisation(T + 0.05)).toBeLessThanOrEqual(cubicMagnetisation(T));
    expect(cubicMagnetisation(4.52)).toBe(0);
  });
});

describe("correlation length", () => {
  it("the simulated correlation falls at the pace of the exact length", () => {
    const xi = squareCorrelationLength(2.5);
    const { correlation } = correlationSample(2.5);
    const amplitude = decayAmplitude(correlation, xi);
    expect(correlation[0]).toBeCloseTo(1, 9);
    for (const r of [4, 6, 8, 10]) expect(Math.abs(correlation[r] / (amplitude * planarDecay(r, xi)) - 1), String(r)).toBeLessThan(0.1);
  });
  it("in carbon dioxide and xenon", () => {
    expect(reachAbove("co2", 1) * 1e9).toBeCloseTo(5.5, 2);
    expect(reachAbove("co2", 1e-3) * 1e9).toBeCloseTo(427, 0);
    expect(reachAbove("xenon", 1) * 1e9).toBeCloseTo(6.54, 2);
    expect(reachAbove("co2", 1e-3, "meanField") * 1e9).toBeCloseTo(82.7, 1);
    expect(reachAbove("co2", kelvinsForReach("co2", 1e-6))).toBeCloseTo(1e-6, 12);
  });
});
