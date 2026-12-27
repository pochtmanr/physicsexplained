import { describe, it, expect } from "vitest";
import { R_GAS, cvMolar, gamma, energyPerMolecule, einsteinFactor } from "@/lib/physics/thermodynamics/equipartition";

describe("cvMolar / gamma", () => {
  it("gives the textbook heat capacities", () => {
    expect(cvMolar(3)).toBeCloseTo(12.47, 2); // single atoms
    expect(cvMolar(5)).toBeCloseTo(20.79, 2); // two-atom molecules at room temperature
    expect(cvMolar(6)).toBeCloseTo(3 * R_GAS, 9); // Dulong–Petit solid
  });

  it("gives the textbook adiabatic exponents", () => {
    expect(gamma(3)).toBeCloseTo(5 / 3, 9);
    expect(gamma(5)).toBeCloseTo(7 / 5, 9);
    expect(gamma(7)).toBeCloseTo(9 / 7, 9);
  });
});

describe("energyPerMolecule", () => {
  it("is (f/2)kT: 6.21e-21 J for f = 3 at 300 K", () => {
    expect(energyPerMolecule(3, 300)).toBeCloseTo(6.213e-21, 23);
  });
});

describe("einsteinFactor", () => {
  it("saturates to 1 at high T and vanishes at low T", () => {
    expect(einsteinFactor(100, 1e6)).toBeCloseTo(1, 3);
    expect(einsteinFactor(6000, 10)).toBeCloseTo(0, 6);
  });
  it("equals 0.9207 at T = θ", () => {
    // e/(e − 1)² = 2.71828/2.95249
    expect(einsteinFactor(500, 500)).toBeCloseTo(0.92067, 4);
  });
  it("rises with T", () => {
    let prev = -1;
    for (let T = 10; T <= 20000; T += 50) {
      const c = einsteinFactor(6000, T);
      expect(c).toBeGreaterThanOrEqual(prev - 1e-12);
      prev = c;
    }
  });
});
