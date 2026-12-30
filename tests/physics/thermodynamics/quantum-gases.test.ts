import { describe, expect, it } from "vitest";
import { ELECTRON_VOLT } from "@/lib/physics/constants";
import {
  K_B,
  boseEinsteinOccupation,
  fermiDiracOccupation,
  maxwellBoltzmannOccupation,
} from "@/lib/physics/thermodynamics/distributions";
import {
  GASES,
  METALS,
  countArrangements,
  degeneracyParameter,
  degeneracyTemperature,
  electronStatesPerEv,
  fermiChemicalPotential,
  fermiEnergy,
  fermiHeatCapacity,
  linearFermiHeatCapacity,
  listArrangements,
  meanFermiEnergy,
  shareAboveFermiEnergy,
  togetherShare,
  type CountingRule,
} from "@/lib/physics/thermodynamics/quantum-gases";

const RULES: CountingRule[] = ["classical", "bosons", "fermions"];

describe("occupations", () => {
  it("have their textbook values", () => {
    expect(fermiDiracOccupation(0)).toBe(0.5);
    expect(fermiDiracOccupation(-40)).toBeCloseTo(1, 12);
    expect(boseEinsteinOccupation(Math.LN2)).toBeCloseTo(1, 12);
    expect(boseEinsteinOccupation(0)).toBeNaN();
    expect(boseEinsteinOccupation(-1)).toBeNaN();
    expect(fermiDiracOccupation(1)).toBeCloseTo(0.26894, 5);
    expect(boseEinsteinOccupation(1)).toBeCloseTo(0.58198, 5);
    expect(maxwellBoltzmannOccupation(1)).toBeCloseTo(0.36788, 5);
  });
  it("agree to 1 % at x = 5, with the classical one in between", () => {
    const [f, c, b] = [fermiDiracOccupation(5), maxwellBoltzmannOccupation(5), boseEinsteinOccupation(5)];
    expect(f).toBeLessThan(c);
    expect(c).toBeLessThan(b);
    expect(b / f - 1).toBeLessThan(0.014);
  });
});

describe("counting", () => {
  it("gives 9, 6 and 3 for two particles in three states", () => {
    expect(RULES.map((r) => countArrangements(r, 2, 3))).toEqual([9, 6, 3]);
    expect(RULES.map((r) => countArrangements(r, 3, 3))).toEqual([27, 10, 1]);
    expect(RULES.map((r) => togetherShare(r, 2, 3))).toEqual([1 / 3, 1 / 2, 0]);
    expect(togetherShare("fermions", 3, 2)).toBeNull();
  });
  it("lists as many different arrangements as the formula counts", () => {
    for (const rule of RULES)
      for (let n = 1; n <= 4; n++)
        for (let g = 1; g <= 5; g++) {
          const rows = listArrangements(rule, n, g).map(String);
          expect(rows.length).toBe(countArrangements(rule, n, g));
          expect(new Set(rows).size).toBe(rows.length);
        }
  });
});

describe("Fermi gas", () => {
  it("gives the tabulated Fermi energies within 1 %", () => {
    const eV = (id: keyof typeof METALS) => fermiEnergy(METALS[id].n) / ELECTRON_VOLT;
    expect(eV("copper") / 7.0).toBeCloseTo(1, 2);
    expect(eV("sodium") / 3.24).toBeCloseTo(1, 2);
    expect(eV("aluminium") / 11.7).toBeCloseTo(1, 2);
    expect(fermiEnergy(METALS.copper.n) / K_B / 8.16e4).toBeCloseTo(1, 2);
  });
  it("fills its states with the right number of electrons", () => {
    const EF = fermiEnergy(METALS.copper.n) / ELECTRON_VOLT;
    expect((2 / 3) * EF * electronStatesPerEv(EF)).toBeCloseTo(8.47, 6);
  });
  it("has the known chemical potential", () => {
    expect(fermiChemicalPotential(0)).toBe(1);
    expect(fermiChemicalPotential(0.01)).toBeCloseTo(1 - (Math.PI ** 2 * 1e-4) / 12, 6);
    expect(fermiChemicalPotential(0.1)).toBeCloseTo(1 - Math.PI ** 2 / 1200 - Math.PI ** 4 / 8e5, 4);
    expect(fermiChemicalPotential(0.9887)).toBeCloseTo(0, 2);
  });
  it("has mean energy 3/5 when cold and a linear, then classical heat capacity", () => {
    expect(meanFermiEnergy(0)).toBe(0.6);
    expect(meanFermiEnergy(0.001)).toBeCloseTo(0.6, 4);
    expect(fermiHeatCapacity(0.004) / linearFermiHeatCapacity(0.004)).toBeCloseTo(1, 3);
    expect(fermiHeatCapacity(5)).toBeGreaterThan(1.45);
    expect(fermiHeatCapacity(5)).toBeLessThan(1.5);
    expect(shareAboveFermiEnergy(0.0037) / (1.5 * Math.LN2 * 0.0037)).toBeCloseTo(1, 2);
  });
});

describe("degeneracy", () => {
  const value = (id: keyof typeof GASES) => degeneracyParameter(GASES[id].n, GASES[id].T, GASES[id].m);
  it("separates classical from quantum gases", () => {
    expect(value("air")).toBeCloseTo(1.69e-7, 9);
    expect(value("copper")).toBeGreaterThan(6500);
    expect(value("copper")).toBeLessThan(7000);
    expect(value("helium")).toBeCloseTo(1.44, 2);
    expect(value("rubidium")).toBeCloseTo(0.24, 2);
    expect(value("whiteDwarf")).toBeGreaterThan(3000);
    expect(value("sun")).toBeCloseTo(0.43, 1);
  });
  it("is one at the degeneracy temperature", () => {
    for (const g of Object.values(GASES)) expect(degeneracyParameter(g.n, degeneracyTemperature(g.n, g.m), g.m)).toBeCloseTo(1, 10);
  });
});
