import { describe, expect, it } from "vitest";
import {
  CATALOGUE,
  GLASSES,
  LINE_UM,
  colourSpread,
  doubletCurvatures,
  doubletPowers,
  focalShift,
  glass,
  glassNumbers,
  sellmeierIndex,
} from "@/lib/physics/optical-glass";

const bk7 = glass("N-BK7");
const sf11 = glass("N-SF11");
const F = 100;

describe("optical glasses", () => {
  // n_d and V_d as printed in the SCHOTT catalogue.
  it.each([
    ["N-FK51A", 1.48656, 84.47],
    ["N-BK7", 1.5168, 64.17],
    ["N-SK16", 1.62041, 60.32],
    ["N-LAK34", 1.72916, 54.5],
    ["N-F2", 1.62005, 36.43],
    ["N-LASF9", 1.85025, 32.17],
    ["N-SF11", 1.78472, 25.68],
    ["N-SF57", 1.84666, 23.78],
  ] as const)("%s matches the catalogue", (name, nd, vd) => {
    const n = glassNumbers(glass(name));
    expect(n.nd).toBeCloseTo(nd, 5);
    expect(Math.abs(n.abbe - vd)).toBeLessThan(0.011);
  });

  it("gives calcium fluoride 1.434 and 95", () => {
    const n = glassNumbers(glass("CaF₂"));
    expect(n.nd).toBeCloseTo(1.4338, 3);
    expect(n.abbe).toBeCloseTo(95, 0);
  });

  it("lists the glasses by falling Abbe number and sorts them at V = 50", () => {
    const v = GLASSES.map((g) => glassNumbers(g).abbe);
    expect(v).toEqual([...v].sort((a, b) => b - a));
    for (const g of GLASSES) expect(glassNumbers(g).abbe < 50).toBe(g.family === "flint");
  });

  it("has normal dispersion across the visible", () => {
    for (const g of GLASSES)
      for (let um = 0.4; um < 0.7; um += 0.01)
        expect(sellmeierIndex(g, um)).toBeGreaterThan(sellmeierIndex(g, um + 0.01));
  });

  it("keeps the cloud inside the axes of the diagram", () => {
    for (const [n, v] of CATALOGUE) {
      expect(n).toBeGreaterThan(1.4);
      expect(n).toBeLessThan(2.06);
      expect(v).toBeGreaterThan(18);
      expect(v).toBeLessThan(98);
    }
  });
});

describe("doublet", () => {
  it("spreads the focus of a single lens by about f / V", () => {
    const spread = colourSpread(bk7, sf11, 0, F);
    expect(spread).toBeCloseTo(F / 64.17, 1);
    // Blue comes to a focus first.
    expect(focalShift(bk7, sf11, 0, LINE_UM.F, F)).toBeCloseTo(-1.067, 3);
    expect(focalShift(bk7, sf11, 0, LINE_UM.C, F)).toBeCloseTo(0.482, 3);
  });

  it("keeps the total power and brings F and C together at full correction", () => {
    for (const s of [0, 0.4, 1, 1.3]) {
      const p = doubletPowers(bk7, sf11, s);
      expect(p.crown + p.flint).toBeCloseTo(1, 12);
      expect(focalShift(bk7, sf11, s, LINE_UM.d, F)).toBeCloseTo(0, 10);
    }
    expect(focalShift(bk7, sf11, 1, LINE_UM.F, F)).toBeCloseTo(focalShift(bk7, sf11, 1, LINE_UM.C, F), 10);
    expect(colourSpread(bk7, sf11, 0, F) / colourSpread(bk7, sf11, 1, F)).toBeGreaterThan(20);
  });

  it("obeys f₁V₁ + f₂V₂ = 0", () => {
    const p = doubletPowers(bk7, sf11, 1);
    expect(glassNumbers(bk7).abbe / p.crown + glassNumbers(sf11).abbe / p.flint).toBeCloseTo(0, 9);
  });

  it("curves the surfaces to give those powers", () => {
    const [c1, c2, c3] = doubletCurvatures(bk7, sf11, 1, F);
    const p = doubletPowers(bk7, sf11, 1);
    expect((glassNumbers(bk7).nd - 1) * (c1 - c2) * F).toBeCloseTo(p.crown, 12);
    expect((glassNumbers(sf11).nd - 1) * (c2 - c3) * F).toBeCloseTo(p.flint, 12);
  });
});
