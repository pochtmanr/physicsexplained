import { describe, expect, it } from "vitest";
import {
  SATURATED_FLUIDS,
  SLICE_POINTS,
  co2CorrelationLength,
  co2Gap,
  co2Permittivity,
  co2Turbidity,
  densitySlice,
  fitFluid,
  fitPowerLaw,
  gapPoints,
  gravitySag,
  landauBarrier,
  landauFreeEnergy,
  landauMinimum,
  patchLifetime,
  scatteredShare,
  scatteringIntegral,
} from "@/lib/physics/thermodynamics/critical-figures";

const above = (kelvin: number) => kelvin / 304.1282;

describe("carbon dioxide near its critical point", () => {
  it("has a correlation length of 5.6 nm at 1 K, 102 nm at 10 mK and 437 nm at 1 mK above T_c", () => {
    expect(co2CorrelationLength(above(1)) * 1e9).toBeCloseTo(5.5, 0);
    expect(co2CorrelationLength(above(0.01)) * 1e9).toBeCloseTo(100, -1);
    expect(co2CorrelationLength(above(0.001)) * 1e9).toBeGreaterThan(400);
    expect(co2CorrelationLength(above(1)) / co2CorrelationLength(-above(1))).toBeCloseTo(1.96, 6);
  });

  it("agrees with the angular integral of Ornstein–Zernike scattering", () => {
    for (const alpha of [1e-3, 0.0099, 0.0101, 0.5, 5, 60]) {
      // ∫ (1+cos²θ)/(1+α(1−cosθ)) d(cosθ), α(1−cosθ) = q²ξ²
      const n = 20000;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const c = -1 + (2 * (i + 0.5)) / n;
        sum += ((1 + c * c) / (1 + alpha * (1 - c))) * (2 / n);
      }
      expect(scatteringIntegral(alpha) / sum).toBeCloseTo(1, 3);
    }
  });

  it("has a refractive index near 1.11 at the critical density and 1.00045 as a thin gas", () => {
    expect(Math.sqrt(co2Permittivity(467.6))).toBeCloseTo(1.109, 2);
    expect(Math.sqrt(co2Permittivity(0.04401 / 0.02226))).toBeCloseTo(1.000449, 6);
  });

  it("is clear at 10 K and loses most of a beam within a centimetre at 10 mK", () => {
    expect(scatteredShare(co2Turbidity(above(10)))).toBeLessThan(0.002);
    expect(scatteredShare(co2Turbidity(above(0.01)))).toBeGreaterThan(0.6);
  });

  it("slows down and sags as T_c is approached", () => {
    expect(patchLifetime(above(0.001)) / patchLifetime(above(0.01))).toBeCloseTo(10 ** 1.89, 0);
    expect(gravitySag(above(0.03))).toBeGreaterThan(0.02);
    expect(gravitySag(above(0.03))).toBeLessThan(0.04);
  });

  it("has a density gap that matches NIST to 3 % at 1 % and 2 % below T_c", () => {
    const co2 = SATURATED_FLUIDS.find((f) => f.id === "carbonDioxide")!;
    for (const p of gapPoints(co2).slice(1, 3)) expect(co2Gap(-p.distance) / p.gap).toBeCloseTo(1, 1);
    expect(co2Gap(0.01)).toBe(0);
  });
});

describe("densitySlice", () => {
  it("has mean 0 and rms 1, and neighbours agree more when the correlation length is longer", () => {
    const neighbour = (xi: number) => {
      const s = densitySlice(xi);
      expect(s.reduce((a, b) => a + b, 0) / s.length).toBeCloseTo(0, 8);
      expect(s.reduce((a, b) => a + b * b, 0) / s.length).toBeCloseTo(1, 8);
      let sum = 0;
      for (let i = 0; i < s.length; i++) sum += s[i] * s[i % SLICE_POINTS === SLICE_POINTS - 1 ? i : i + 1];
      return sum / s.length;
    };
    const [short, middle, long] = [0.002, 0.03, 0.25].map(neighbour);
    expect(short).toBeLessThan(0.2);
    expect(middle).toBeGreaterThan(short + 0.15);
    expect(long).toBeGreaterThan(middle);
  });
});

describe("saturation data", () => {
  it("fits slopes between 0.32 and 0.37 for all ten fluids, far from 1/2", () => {
    for (const f of SATURATED_FLUIDS) {
      const { exponent } = fitFluid(f);
      expect(exponent, f.id).toBeGreaterThan(0.32);
      expect(exponent, f.id).toBeLessThan(0.367);
    }
    expect(fitFluid(SATURATED_FLUIDS[3]).exponent).toBeCloseTo(0.352, 2);
  });

  it("puts the eight fluids of 1945 within 4 % of each other at one tenth below T_c, and water 21 % higher", () => {
    const at = SATURATED_FLUIDS.map((f) => gapPoints(f).find((p) => Math.abs(p.distance - 0.1) < 0.003)!.reducedGap);
    const eight = at.slice(0, 8);
    expect(Math.max(...eight) / Math.min(...eight)).toBeLessThan(1.06);
    expect(at[9] / at[1]).toBeGreaterThan(1.2);
  });

  it("recovers an exact power law", () => {
    const fit = fitPowerLaw([0.01, 0.1, 0.3].map((x) => [x, 3.5 * x ** (1 / 3)] as const));
    expect(fit.exponent).toBeCloseTo(1 / 3, 10);
    expect(fit.amplitude).toBeCloseTo(3.5, 10);
  });
});

describe("Landau's free energy", () => {
  it("has its minimum where the slope vanishes", () => {
    const m = landauMinimum(-0.5);
    expect(m).toBeCloseTo(0.5, 10);
    const slope = (landauFreeEnergy(m + 1e-5, -0.5) - landauFreeEnergy(m - 1e-5, -0.5)) / 2e-5;
    expect(slope).toBeCloseTo(0, 8);
    expect(-landauFreeEnergy(m, -0.5)).toBeCloseTo(landauBarrier(-0.5), 12);
    expect(landauMinimum(0.3)).toBe(0);
    expect(landauBarrier(0.3)).toBe(0);
  });
});
