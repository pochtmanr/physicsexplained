import { describe, expect, it } from "vitest";
import { BOHR_RADIUS, ELECTRON_MASS } from "@/lib/physics/constants";
import { bohrRadiusM, bohrSpeed } from "@/lib/physics/quantum/bohr";
import {
  C60_MASS, NEUTRON_MASS, electronWavelength, momentumFromSpeed, orbitClosure, orbitWavelength,
  speedFromMomentum, wavelengthFromKineticEv, wavelengthFromSpeed, wavelengthNonRelativisticEv,
} from "@/lib/physics/quantum/matter-waves";

describe("de Broglie wavelength", () => {
  it("electrons: 100 V → 0.1226 nm, 54 V → 0.1669 nm", () => {
    expect(electronWavelength(100) * 1e9).toBeCloseTo(0.1226, 4);
    expect(electronWavelength(54) * 1e9).toBeCloseTo(0.1669, 4);
  });
  it("microscope electrons need relativity: 200 kV → 2.508 pm, not 2.742 pm", () => {
    expect(electronWavelength(200e3) * 1e12).toBeCloseTo(2.508, 3);
    expect(wavelengthNonRelativisticEv(ELECTRON_MASS, 200e3) * 1e12).toBeCloseTo(2.742, 3);
  });
  it("thermal neutron, 25.3 meV → 0.180 nm; C₆₀ at 220 m/s → 2.5 pm", () => {
    expect(wavelengthFromKineticEv(NEUTRON_MASS, 0.0253) * 1e9).toBeCloseTo(0.18, 3);
    expect(wavelengthFromSpeed(C60_MASS, 220) * 1e12).toBeCloseTo(2.52, 2);
  });
  it("speed and momentum are inverse", () => {
    const v = 1.5e8;
    expect(speedFromMomentum(ELECTRON_MASS, momentumFromSpeed(ELECTRON_MASS, v)) / v).toBeCloseTo(1, 12);
  });
});

describe("waves round an orbit", () => {
  it("exactly n wavelengths fit Bohr orbit n", () => {
    for (const n of [1, 2, 3, 6]) {
      expect((2 * Math.PI * bohrRadiusM(n)) / orbitWavelength(n)).toBeCloseTo(n, 9);
      expect(wavelengthFromSpeed(ELECTRON_MASS, bohrSpeed(n)) / orbitWavelength(n)).toBeCloseTo(1, 3);
    }
    expect(orbitWavelength(1)).toBeCloseTo(2 * Math.PI * BOHR_RADIUS, 20);
  });
  it("whole numbers survive, others cancel", () => {
    expect(orbitClosure(3, 50)).toBe(1);
    expect(orbitClosure(3.5, 50)).toBeCloseTo(0, 9);
    expect(orbitClosure(3.3, 200)).toBeLessThan(0.01);
  });
});
