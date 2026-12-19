import { describe, expect, it } from "vitest";
import {
  CARBON_ATOM_MASS,
  COMPTON_WAVELENGTH,
  ELECTRON_REST_ENERGY,
  MO_K_ALPHA,
  comptonEdge,
  comptonEvent,
  comptonShift,
  comptonShiftForMass,
  comptonSpectrumPeaks,
  electronRecoilAngle,
  fractionalShift,
  photonEnergy,
  photonMomentum,
  recoilKineticEnergy,
  scatteredEnergy,
  wavelengthFromEnergy,
} from "@/lib/physics/quantum/compton-quantum";
import { ELECTRON_MASS, ELEMENTARY_CHARGE, SPEED_OF_LIGHT } from "@/lib/physics/constants";

const deg = (d: number) => (d * Math.PI) / 180;
const keV = 1e3 * ELEMENTARY_CHARGE;

describe("Compton wavelength and shift", () => {
  it("λ_C = h/(m_e c) = 2.42631 pm (CODATA 2018: 2.42631023867 pm)", () => {
    expect(COMPTON_WAVELENGTH * 1e12).toBeCloseTo(2.42631023867, 8);
    expect(COMPTON_WAVELENGTH * 1e12).toBeCloseTo(2.426, 3);
  });

  it("Δλ(0°) = 0, Δλ(90°) = λ_C, Δλ(180°) = 2λ_C", () => {
    expect(comptonShift(0)).toBe(0);
    expect(comptonShift(deg(90)) / COMPTON_WAVELENGTH).toBeCloseTo(1, 12);
    expect(comptonShift(deg(180)) / COMPTON_WAVELENGTH).toBeCloseTo(2, 12);
  });

  it("the shift does not depend on λ, the fractional shift does", () => {
    const a = comptonEvent(10e-12, deg(60));
    const b = comptonEvent(100e-12, deg(60));
    expect(a.shift).toBeCloseTo(b.shift, 20);
    expect(fractionalShift(10e-12, deg(60)) / fractionalShift(100e-12, deg(60))).toBeCloseTo(10, 10);
    // Mo Kα at 90°: 2.426 / 71.1 = 3.41 %.
    expect(fractionalShift(MO_K_ALPHA, deg(90)) * 100).toBeCloseTo(3.4125, 3);
  });

  it("a whole carbon atom shifts the line by ~1.1 × 10⁻⁴ pm at 90°", () => {
    const s = comptonShiftForMass(deg(90), CARBON_ATOM_MASS) * 1e12;
    expect(s).toBeGreaterThan(1.0e-4);
    expect(s).toBeLessThan(1.2e-4);
    expect(comptonShiftForMass(deg(90), ELECTRON_MASS)).toBeCloseTo(COMPTON_WAVELENGTH, 22);
  });
});

describe("photon momentum and energy", () => {
  it("Mo Kα photon: p = h/λ = 9.319 × 10⁻²⁴ kg·m/s, E = 17.44 keV", () => {
    // Hand: 6.62607015e-34 / 71.1e-12 = 9.31937e-24
    expect(photonMomentum(MO_K_ALPHA)).toBeCloseTo(9.31937e-24, 28);
    // hc = 1239.84 eV·nm; 1239.84 / 0.0711 nm = 17437.9 eV
    expect(photonEnergy(MO_K_ALPHA) / keV).toBeCloseTo(17.4379, 3);
    expect(photonEnergy(MO_K_ALPHA)).toBeCloseTo(photonMomentum(MO_K_ALPHA) * SPEED_OF_LIGHT, 25);
  });

  it("wavelengthFromEnergy inverts photonEnergy", () => {
    expect(wavelengthFromEnergy(photonEnergy(MO_K_ALPHA))).toBeCloseTo(MO_K_ALPHA, 22);
  });
});

describe("one collision", () => {
  it("conserves momentum to 1e-9 relative in both components", () => {
    for (const thetaDeg of [0, 30, 45, 90, 135, 180]) {
      for (const lambda of [5e-12, MO_K_ALPHA, 120e-12]) {
        const e = comptonEvent(lambda, deg(thetaDeg));
        const p = e.pIn.x;
        expect(Math.abs(e.pOut.x + e.pElectron.x - e.pIn.x) / p).toBeLessThan(1e-9);
        expect(Math.abs(e.pOut.y + e.pElectron.y - e.pIn.y) / p).toBeLessThan(1e-9);
      }
    }
  });

  it("puts the electron on the relativistic mass shell: (mc² + K)² = (p_e c)² + (mc²)²", () => {
    for (const thetaDeg of [10, 60, 90, 150, 180]) {
      for (const lambda of [2e-12, MO_K_ALPHA]) {
        const e = comptonEvent(lambda, deg(thetaDeg));
        const total = ELECTRON_REST_ENERGY + e.kinetic;
        const pc = e.electronMomentum * SPEED_OF_LIGHT;
        const lhs = total * total;
        const rhs = pc * pc + ELECTRON_REST_ENERGY * ELECTRON_REST_ENERGY;
        expect(Math.abs(lhs - rhs) / rhs).toBeLessThan(1e-9);
      }
    }
  });

  it("Mo Kα at 90°: λ′ = 73.526 pm, K = 575.4 eV", () => {
    const e = comptonEvent(MO_K_ALPHA, deg(90));
    expect(e.lambdaOut * 1e12).toBeCloseTo(73.5263, 3);
    // Hand: 1239.84 × (1/0.0711 − 1/0.0735263) eV = 575.4 eV
    expect(e.kinetic / ELEMENTARY_CHARGE).toBeCloseTo(575.4, 0);
    expect(recoilKineticEnergy(MO_K_ALPHA, deg(90))).toBeCloseTo(e.kinetic, 25);
  });

  it("recoil angle: triangle and closed form agree; limits θ = 0 → 90°, θ = 180° → 0°", () => {
    for (const thetaDeg of [5, 45, 90, 120, 175]) {
      const e = comptonEvent(MO_K_ALPHA, deg(thetaDeg));
      expect(e.recoilAngle).toBeCloseTo(electronRecoilAngle(MO_K_ALPHA, deg(thetaDeg)), 10);
    }
    expect(electronRecoilAngle(MO_K_ALPHA, 0)).toBeCloseTo(Math.PI / 2, 12);
    expect(electronRecoilAngle(MO_K_ALPHA, Math.PI)).toBeCloseTo(0, 12);
  });

  it("50 keV at 120°: φ = 27.7° (cot φ = (1 + 50/511) tan 60°)", () => {
    const lambda = wavelengthFromEnergy(50 * keV);
    const phi = (electronRecoilAngle(lambda, deg(120)) * 180) / Math.PI;
    expect(phi).toBeCloseTo(27.74, 1);
  });
});

describe("energies and the Compton edge", () => {
  it("¹³⁷Cs 661.657 keV: edge at 477.3 keV, back-scattered photon 184.3 keV", () => {
    const E = 661.657 * keV;
    expect(comptonEdge(E) / keV).toBeCloseTo(477.33, 1);
    expect(scatteredEnergy(E, Math.PI) / keV).toBeCloseTo(184.32, 1);
    expect((comptonEdge(E) + scatteredEnergy(E, Math.PI)) / keV).toBeCloseTo(661.657, 6);
  });

  it("scatteredEnergy agrees with the wavelength route", () => {
    const e = comptonEvent(MO_K_ALPHA, deg(135));
    expect(scatteredEnergy(e.energyIn, deg(135)) / e.energyOut).toBeCloseTo(1, 12);
  });
});

describe("schematic spectrum", () => {
  it("places the two peaks exactly at λ₀ and λ₀ + Δλ", () => {
    const pk = comptonSpectrumPeaks(MO_K_ALPHA, deg(90));
    expect(pk.unshiftedCentre).toBe(MO_K_ALPHA);
    expect(pk.shiftedCentre - pk.unshiftedCentre).toBeCloseTo(COMPTON_WAVELENGTH, 22);
    const at0 = comptonSpectrumPeaks(MO_K_ALPHA, 0);
    expect(at0.shiftedCentre).toBe(at0.unshiftedCentre);
  });
});
