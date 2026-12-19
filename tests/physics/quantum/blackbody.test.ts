import { describe, expect, it } from "vitest";
import {
  BOLTZMANN_CONSTANT,
  PLANCK_CONSTANT,
  SPEED_OF_LIGHT,
  STEFAN_BOLTZMANN,
} from "@/lib/physics/constants";
import {
  X_PEAK_LAMBDA,
  X_PEAK_NU,
  bandFraction,
  energyDensityClassicalBelow,
  energyDensityPlanckBelow,
  energyDensityTotal,
  fractionBetweenX,
  meanModeEnergyClassical,
  meanModeEnergyPlanck,
  photonNumberDensity,
  planckLambda,
  planckNu,
  rayleighJeansLambda,
  rayleighJeansNu,
  stefanBoltzmannExitance,
  visibleFraction,
  wienApproxLambda,
  wienPeakLambda,
  wienPeakNu,
} from "@/lib/physics/quantum/blackbody";

describe("black-body maths", () => {
  it("puts the Sun's peak (5778 K) at 501.5 nm", () => {
    expect(wienPeakLambda(5778) * 1e9).toBeCloseTo(501.5, 1);
  });

  it("has its numerical maximum where Wien's law says", () => {
    const T = 3000;
    let best = 0;
    let at = 0;
    for (let nm = 500; nm <= 1500; nm += 0.1) {
      const b = planckLambda(nm * 1e-9, T);
      if (b > best) {
        best = b;
        at = nm;
      }
    }
    expect(at).toBeCloseTo(wienPeakLambda(T) * 1e9, 0);
  });

  it("gets b from h, c and k through the root 4.965", () => {
    const b = (PLANCK_CONSTANT * SPEED_OF_LIGHT) / (BOLTZMANN_CONSTANT * X_PEAK_LAMBDA);
    expect(b).toBeCloseTo(2.897771955e-3, 11);
    expect(X_PEAK_LAMBDA).toBeCloseTo(5 * (1 - Math.exp(-X_PEAK_LAMBDA)), 12);
    expect(X_PEAK_NU).toBeCloseTo(3 * (1 - Math.exp(-X_PEAK_NU)), 12);
  });

  it("puts the frequency peak of the CMB (2.72548 K) at 160.2 GHz, not at c/λ_max", () => {
    expect(wienPeakNu(2.72548) / 1e9).toBeCloseTo(160.2, 1);
    expect(wienPeakLambda(2.72548) * 1e3).toBeCloseTo(1.063, 3);
    expect(SPEED_OF_LIGHT / wienPeakLambda(2.72548) / 1e9).toBeCloseTo(282.0, 0);
  });

  it("joins Rayleigh–Jeans at long wavelengths", () => {
    const T = 1000;
    const ratio = planckLambda(1e-2, T) / rayleighJeansLambda(1e-2, T); // 1 cm, x ≈ 1.4e-3
    expect(ratio).toBeGreaterThan(0.999);
    expect(ratio).toBeLessThan(1);
    expect(planckNu(1e9, T) / rayleighJeansNu(1e9, T)).toBeCloseTo(1, 4);
  });

  it("joins Wien's formula at short wavelengths", () => {
    const T = 1000;
    const ratio = planckLambda(300e-9, T) / wienApproxLambda(300e-9, T); // x ≈ 48
    expect(ratio).toBeCloseTo(1, 12);
    // …and Wien is too low in the infrared: at x = 1 it gives (e − 1)/e of Planck.
    const lambdaX1 = (PLANCK_CONSTANT * SPEED_OF_LIGHT) / (BOLTZMANN_CONSTANT * T);
    expect(wienApproxLambda(lambdaX1, T) / planckLambda(lambdaX1, T)).toBeCloseTo(1 - Math.exp(-1), 10);
  });

  it("integrates π·B_λ over all wavelengths to σT⁴ within 0.1%", () => {
    for (const T of [300, 2800, 5778, 10000]) {
      // Integrate in ln λ from 10 nm to 1 m: dλ = λ d(ln λ).
      const a = Math.log(10e-9);
      const b = Math.log(1);
      const n = 20000;
      const h = (b - a) / n;
      let s = 0;
      for (let i = 0; i <= n; i++) {
        const lam = Math.exp(a + i * h);
        const w = i === 0 || i === n ? 1 : i % 2 === 0 ? 2 : 4;
        s += w * planckLambda(lam, T) * lam;
      }
      const exitance = (Math.PI * s * h) / 3;
      expect(Math.abs(exitance / stefanBoltzmannExitance(T) - 1)).toBeLessThan(1e-3);
    }
  });

  it("gets σ from h, c and k: 2π⁵k⁴/(15c²h³)", () => {
    const sigma =
      (2 * Math.PI ** 5 * BOLTZMANN_CONSTANT ** 4) /
      (15 * SPEED_OF_LIGHT ** 2 * PLANCK_CONSTANT ** 3);
    expect(sigma / STEFAN_BOLTZMANN).toBeCloseTo(1, 9);
  });

  it("gives a 1 m² black surface at the Sun's 5772 K about 63 MW", () => {
    expect(stefanBoltzmannExitance(5772) / 1e6).toBeCloseTo(62.94, 1);
  });

  it("puts a quarter of the power below the peak wavelength", () => {
    expect(fractionBetweenX(X_PEAK_LAMBDA, 1e9)).toBeCloseTo(0.25005, 4);
    expect(fractionBetweenX(0, 1e9)).toBeCloseTo(1, 6);
  });

  it("puts about 44% of a 5778 K body's power in 380–750 nm and under 10% of a 2800 K filament's", () => {
    expect(visibleFraction(5778)).toBeGreaterThan(0.35);
    expect(visibleFraction(5778)).toBeLessThan(0.45);
    expect(visibleFraction(2800)).toBeLessThan(0.1);
    expect(visibleFraction(2800)).toBeGreaterThan(0.05);
    expect(bandFraction(750e-9, 380e-9, 5778)).toBeCloseTo(visibleFraction(5778), 12);
  });

  it("gives every mode kT classically, Planck's mean energy only when hν ≪ kT", () => {
    const T = 5000;
    const kT = meanModeEnergyClassical(T);
    expect(kT).toBeCloseTo(BOLTZMANN_CONSTANT * T, 30);
    const nuLow = (1e-4 * kT) / PLANCK_CONSTANT;
    expect(meanModeEnergyPlanck(nuLow, T) / kT).toBeCloseTo(1 - 0.5e-4, 6);
    const nu1 = kT / PLANCK_CONSTANT; // hν = kT
    expect(meanModeEnergyPlanck(nu1, T) / kT).toBeCloseTo(1 / (Math.E - 1), 10);
    const nu10 = (10 * kT) / PLANCK_CONSTANT;
    expect(meanModeEnergyPlanck(nu10, T) / kT).toBeCloseTo(10 / Math.expm1(10), 10);
  });

  it("lets the classical total grow without limit and the Planck total converge to aT⁴", () => {
    const T = 3000;
    const kTh = (BOLTZMANN_CONSTANT * T) / PLANCK_CONSTANT;
    expect(energyDensityClassicalBelow(20 * kTh, T)).toBeGreaterThan(8 * energyDensityClassicalBelow(10 * kTh, T) * 0.999);
    expect(energyDensityPlanckBelow(40 * kTh, T) / energyDensityTotal(T)).toBeCloseTo(1, 6);
    // Below hν = kT the two nearly agree.
    const lo = 0.05 * kTh;
    expect(energyDensityPlanckBelow(lo, T) / energyDensityClassicalBelow(lo, T)).toBeCloseTo(1, 1);
  });

  it("fills the CMB with about 411 photons per cubic centimetre", () => {
    expect(photonNumberDensity(2.72548) / 1e6).toBeCloseTo(410.7, 0);
  });
});
