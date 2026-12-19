import { describe, expect, it } from "vitest";
import {
  H_OVER_E,
  PHOTO_METALS,
  collectedFractionUniform,
  electronSpeed,
  fitTwoPoints,
  frequencyFromWavelength,
  getPhotoMetal,
  isAboveThreshold,
  maxKineticEnergyEv,
  photocurrentFraction,
  photonEnergyEvFromFrequency,
  photonEnergyEvFromWavelength,
  photonRate,
  saturationPhotocurrent,
  stoppingVoltage,
  stoppingVoltageAtFrequency,
  thresholdFrequency,
  thresholdWavelength,
  wavelengthFromFrequency,
} from "@/lib/physics/quantum/photoelectric";

describe("photon energy", () => {
  it("a 400 nm photon carries 3.10 eV (hc = 1239.84 eV·nm)", () => {
    expect(photonEnergyEvFromWavelength(400)).toBeCloseTo(3.0996, 3);
  });

  it("agrees between the frequency and wavelength forms", () => {
    const nu = frequencyFromWavelength(532);
    expect(photonEnergyEvFromFrequency(nu)).toBeCloseTo(photonEnergyEvFromWavelength(532), 10);
    expect(wavelengthFromFrequency(nu)).toBeCloseTo(532, 9);
  });

  it("1 PHz light (300 nm) is 4.14 eV, i.e. h/e × ν", () => {
    expect(photonEnergyEvFromFrequency(1e15)).toBeCloseTo(4.1357, 3);
  });
});

describe("threshold", () => {
  it("sodium, φ = 2.75 eV (CRC, polycrystalline): λ₀ ≈ 451 nm", () => {
    expect(thresholdWavelength(getPhotoMetal("na").workFunctionEv)).toBeCloseTo(450.85, 1);
  });

  it("caesium responds to visible light, zinc and copper only to ultraviolet", () => {
    expect(thresholdWavelength(getPhotoMetal("cs").workFunctionEv)).toBeGreaterThan(560);
    expect(thresholdWavelength(getPhotoMetal("zn").workFunctionEv)).toBeLessThan(350);
    expect(thresholdWavelength(getPhotoMetal("cu").workFunctionEv)).toBeLessThan(270);
  });

  it("ν₀ = φ/h, and the photon energy at ν₀ equals φ", () => {
    for (const m of PHOTO_METALS) {
      expect(photonEnergyEvFromFrequency(thresholdFrequency(m.workFunctionEv))).toBeCloseTo(
        m.workFunctionEv,
        10,
      );
    }
  });

  it("below threshold nothing is emitted, whatever the energy deficit", () => {
    expect(isAboveThreshold(2.0, 2.75)).toBe(false);
    expect(maxKineticEnergyEv(2.0, 2.75)).toBe(0);
    expect(stoppingVoltage(2.0, 2.75)).toBe(0);
  });
});

describe("Einstein's equation and the stopping voltage", () => {
  it("400 nm on sodium: K_max = 3.10 − 2.75 = 0.35 eV, V_s = 0.35 V", () => {
    const e = photonEnergyEvFromWavelength(400);
    expect(maxKineticEnergyEv(e, 2.75)).toBeCloseTo(0.3496, 3);
    expect(stoppingVoltage(e, 2.75)).toBeCloseTo(0.3496, 3);
  });

  it("the slope of V_s(ν) is h/e ≈ 4.1357 × 10⁻¹⁵ V·s, the same for every metal", () => {
    expect(H_OVER_E).toBeCloseTo(4.135667696e-15, 22);
    for (const m of PHOTO_METALS) {
      const nu1 = 1.5e15;
      const nu2 = 2.0e15;
      const slope =
        (stoppingVoltageAtFrequency(nu2, m.workFunctionEv) -
          stoppingVoltageAtFrequency(nu1, m.workFunctionEv)) /
        (nu2 - nu1);
      expect(slope / H_OVER_E).toBeCloseTo(1, 10);
    }
  });

  it("recovers h and φ from two (λ, V_s) pairs", () => {
    const phi = 2.75;
    const a = { lambdaNm: 300, stoppingV: stoppingVoltage(photonEnergyEvFromWavelength(300), phi) };
    const b = { lambdaNm: 400, stoppingV: stoppingVoltage(photonEnergyEvFromWavelength(400), phi) };
    const fit = fitTwoPoints(a, b);
    expect(fit.h / 6.62607015e-34).toBeCloseTo(1, 9);
    expect(fit.phiEv).toBeCloseTo(phi, 9);
  });
});

describe("rates and speeds", () => {
  it("1 mW at 400 nm is 2.01 × 10¹⁵ photons per second", () => {
    expect(photonRate(1e-3, 400) / 1e15).toBeCloseTo(2.0138, 3);
  });

  it("quantum efficiency 10 % of that gives 32.3 µA", () => {
    expect(saturationPhotocurrent(1e-3, 400, 0.1) * 1e6).toBeCloseTo(32.26, 1);
  });

  it("a 1 eV electron moves at 5.93 × 10⁵ m/s", () => {
    expect(electronSpeed(1) / 1e5).toBeCloseTo(5.931, 2);
  });
});

describe("schematic I–V curve", () => {
  it("is zero at and beyond the cutoff −V_s", () => {
    expect(photocurrentFraction(-0.35, 0.35)).toBe(0);
    expect(photocurrentFraction(-1, 0.35)).toBe(0);
  });

  it("rises monotonically to saturation", () => {
    let last = 0;
    for (let v = -0.3; v <= 5; v += 0.1) {
      const f = photocurrentFraction(v, 0.35);
      expect(f).toBeGreaterThanOrEqual(last);
      last = f;
    }
    expect(photocurrentFraction(5, 0.35)).toBeGreaterThan(0.999);
  });
});

describe("collected fraction, even energy spread (FIG.02a)", () => {
  it("is 1 for any accelerating voltage and 0 below threshold", () => {
    expect(collectedFractionUniform(0, 0.35)).toBe(1);
    expect(collectedFractionUniform(2, 0.35)).toBe(1);
    expect(collectedFractionUniform(1, 0)).toBe(0);
  });

  it("falls linearly to zero at −V_s", () => {
    expect(collectedFractionUniform(-0.175, 0.35)).toBeCloseTo(0.5, 12);
    expect(collectedFractionUniform(-0.35, 0.35)).toBe(0);
    expect(collectedFractionUniform(-1, 0.35)).toBe(0);
  });
});
