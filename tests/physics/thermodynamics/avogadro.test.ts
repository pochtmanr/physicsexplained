import { describe, expect, it } from "vitest";
import {
  AVOGADRO,
  CRYSTALS,
  PERRIN,
  atomMass,
  atomsPerCell,
  avogadroFromCrystal,
  grainCount,
  grainHeight,
  grainScaleHeight,
  grainWeight,
  perrinMiss,
  type CrystalId,
} from "@/lib/physics/thermodynamics/avogadro";

describe("counting atoms in a crystal", () => {
  it("shares the atoms of a cell", () => {
    expect(atomsPerCell(CRYSTALS.silicon.atoms)).toBe(8);
    expect(atomsPerCell(CRYSTALS.copper.atoms)).toBe(4);
    expect(atomsPerCell(CRYSTALS.iron.atoms)).toBe(2);
  });

  it("gives the same number for every crystal", () => {
    for (const id of Object.keys(CRYSTALS) as CrystalId[]) {
      expect(Math.abs(avogadroFromCrystal(CRYSTALS[id]) / AVOGADRO - 1), id).toBeLessThan(5e-4);
    }
  });

  it("reproduces the silicon-28 result to about a part in ten million", () => {
    expect(Math.abs(avogadroFromCrystal(CRYSTALS.silicon28) / AVOGADRO - 1)).toBeLessThan(2e-7);
    expect(atomMass(CRYSTALS.silicon28)).toBeCloseTo(4.6457e-26, 29);
  });
});

describe("Perrin's grains", () => {
  it("halves about every 30 µm at his result", () => {
    expect(grainWeight()).toBeCloseTo(8.09e-17, 19);
    const halving = grainScaleHeight(PERRIN.result) * Math.LN2;
    expect(halving * 1e6).toBeGreaterThan(28);
    expect(halving * 1e6).toBeLessThan(31);
  });

  it("fits his counts best near his result", () => {
    expect(perrinMiss(PERRIN.result)).toBeLessThan(1.1);
    expect(perrinMiss(AVOGADRO)).toBeGreaterThan(1.3);
    expect(perrinMiss(3e23)).toBeGreaterThan(perrinMiss(AVOGADRO));
    expect(perrinMiss(1e25)).toBeGreaterThan(100);
  });

  it("starts the curve at the lowest reading", () => {
    expect(grainCount(5e-6, 1e24)).toBeCloseTo(100, 9);
  });

  it("spreads the grains by the same law", () => {
    expect(grainHeight(0, AVOGADRO)).toBeCloseTo(0, 12);
    expect(grainHeight(1 - 1e-12, AVOGADRO)).toBeCloseTo(PERRIN.depth, 9);
    // Half of all grains lie below the height given by q = 1/2.
    const H = grainScaleHeight(AVOGADRO);
    const h = grainHeight(0.5, AVOGADRO);
    const below = (1 - Math.exp(-h / H)) / (1 - Math.exp(-PERRIN.depth / H));
    expect(below).toBeCloseTo(0.5, 9);
  });
});
