import { describe, expect, it } from "vitest";
import {
  ATP_STANDARD,
  BODY_TEMPERATURE,
  FITTED_EXPONENT,
  GLUCOSE_PHOSPHATE_STANDARD,
  NAMED_MAMMALS,
  RED_CELL,
  atpEquilibriumRatio,
  atpFreeEnergy,
  glucosePhosphateFreeEnergy,
  highestProductRatio,
  layerState,
  metabolicPower,
  metabolicScatter,
  planetBudget,
  reactionFreeEnergy,
  restingLayer,
  rollStrength,
  selectionCost,
  stepRolls,
} from "@/lib/physics/thermodynamics/life-figures";
import { MAMMAL_METABOLISM } from "@/lib/physics/thermodynamics/mammal-metabolism";

describe("the Earth's entropy", () => {
  it("absorbs 1.2e17 W, radiates at 255 K and exports more than 22 times the entropy", () => {
    const e = planetBudget(0.3);
    expect(e.power / 1.215e17).toBeCloseTo(1, 3);
    expect(e.temperature).toBeCloseTo(254.6, 1);
    expect(e.entropyIn / 2.806e13).toBeCloseTo(1, 3);
    expect(e.entropyOut / 6.363e14).toBeCloseTo(1, 3);
    expect(e.ratio).toBeCloseTo(5772 / 254.58, 2);
    expect(e.ratio).toBeCloseTo(22.7, 1);
  });
  it("is colder and sends out more photons for each one farther from the Sun", () => {
    expect(planetBudget(0.3, 4).temperature).toBeCloseTo(planetBudget(0.3, 1).temperature / 2, 6);
    expect(planetBudget(0.9).ratio).toBeGreaterThan(planetBudget(0).ratio);
  });
});

describe("metabolic scaling", () => {
  it("holds 422 mammals and fits an exponent of 0.71", () => {
    expect(MAMMAL_METABOLISM).toHaveLength(422);
    expect(FITTED_EXPONENT).toBeCloseTo(0.709, 3);
    expect(metabolicPower(1, FITTED_EXPONENT)).toBeCloseTo(2.85, 2);
  });
  it("cannot tell 2/3 from 3/4, and rules out 1", () => {
    expect(metabolicScatter(2 / 3)).toBeCloseTo(1.558, 2);
    expect(metabolicScatter(0.75)).toBeCloseTo(1.557, 2);
    expect(metabolicScatter(FITTED_EXPONENT)).toBeCloseTo(1.536, 2);
    expect(metabolicScatter(1)).toBeCloseTo(2.42, 1);
  });
  it("names the right animals", () => {
    expect(MAMMAL_METABOLISM[NAMED_MAMMALS.mouse]).toEqual([0.018, 0.271]);
    expect(MAMMAL_METABOLISM[NAMED_MAMMALS.human]).toEqual([70, 82.8]);
    expect(MAMMAL_METABOLISM[NAMED_MAMMALS.elephant][0]).toBe(3672);
  });
});

describe("ATP", () => {
  const atp = RED_CELL.atp / RED_CELL.adp;
  const g6p = RED_CELL.g6p / RED_CELL.glucose;
  it("agrees with the tabulated −34 kJ/mol for the first step of glycolysis in the red cell", () => {
    expect(atpFreeEnergy(atp)).toBeCloseTo(-54.97, 1);
    expect(glucosePhosphateFreeEnergy(g6p)).toBeCloseTo(21.05, 1);
    expect(atpFreeEnergy(atp) + glucosePhosphateFreeEnergy(g6p)).toBeCloseTo(-33.9, 1);
  });
  it("has nothing to give at its equilibrium ratio", () => {
    expect(atpFreeEnergy(atpEquilibriumRatio())).toBeCloseTo(0, 9);
    expect(atpEquilibriumRatio()).toBeGreaterThan(7e-9);
    expect(atpEquilibriumRatio()).toBeLessThan(7.6e-9);
  });
  it("raises the reachable product by the same factor whatever the reaction", () => {
    expect(glucosePhosphateFreeEnergy(highestProductRatio(null))).toBeCloseTo(0, 9);
    const r = highestProductRatio(atp);
    expect(glucosePhosphateFreeEnergy(r) + atpFreeEnergy(atp)).toBeCloseTo(0, 9);
    expect(reactionFreeEnergy(ATP_STANDARD + GLUCOSE_PHOSPHATE_STANDARD, r / atp)).toBeCloseTo(0, 9);
  });
  it("joins an amino acid for about 26 times the least cost of choosing it", () => {
    // Kempes et al.: 4 × 47.7 kJ/mol at 300 K.
    expect((4 * 47_700) / 6.02214076e23 / selectionCost(20, 300)).toBeCloseTo(25.5, 1);
    expect(BODY_TEMPERATURE).toBeCloseTo(310.15, 6);
  });
});

describe("the heated layer", () => {
  it("starts to turn over just below 1 K", () => {
    expect(layerState(0.96).nusselt).toBe(1);
    expect(layerState(0.98).nusselt).toBeGreaterThan(1);
  });
  it("makes more entropy with rolls than without", () => {
    const s = layerState(2);
    expect(s.rayleigh).toBeGreaterThan(3500);
    expect(s.rayleigh).toBeLessThan(3560);
    expect(s.nusselt).toBeCloseTo(1.75, 1);
    expect(s.entropy).toBeCloseTo((s.flux * 2) / 293.15 ** 2, 6);
    expect(s.entropy).toBeGreaterThan(1.7 * s.entropyConduction);
  });
  it("model: disturbances die below the threshold, grow above it and saturate", () => {
    const below = restingLayer(48, 32, 1);
    stepRolls(below, -0.3, 800);
    expect(rollStrength(below)).toBeLessThan(0.002);
    const above = restingLayer(48, 32, 1);
    stepRolls(above, 0.4, 4000);
    const strength = rollStrength(above);
    // One pair of rolls: u = √(4ε/3) cos x, rms √(2ε/3).
    expect(strength).toBeGreaterThan(0.75 * Math.sqrt((2 * 0.4) / 3));
    expect(strength).toBeLessThan(1.1 * Math.sqrt((2 * 0.4) / 3));
    stepRolls(above, 1.08, 2000);
    expect(rollStrength(above)).toBeLessThan(1);
    stepRolls(above, -0.5, 2000);
    expect(rollStrength(above)).toBeLessThan(0.01);
  });
});
