import { describe, expect, it } from "vitest";
import {
  AIR_GAMMA, AIR_L, ATMOSPHERE_KPA, CROSSOVER_PD, MODEL_MINIMUM_PD, airBreakdownField, airBreakdownVoltage,
  avalancheSize, measuredFitVoltage, successors, townsendVoltage,
} from "@/lib/physics/gas-breakdown";

describe("Paschen's curve for air", () => {
  it("has its lowest point at 327 V and rises on both sides", () => {
    expect(townsendVoltage(MODEL_MINIMUM_PD)).toBeCloseTo(327, 6);
    expect(airBreakdownVoltage(MODEL_MINIMUM_PD * 0.7)).toBeGreaterThan(327);
    expect(airBreakdownVoltage(MODEL_MINIMUM_PD * 1.4)).toBeGreaterThan(327);
    expect(airBreakdownVoltage(AIR_L / 112.5)).toBe(Infinity);
  });
  it("gives about 31 kV for a gap of 1 cm at 1 bar", () => {
    expect(airBreakdownVoltage(100)).toBeCloseTo(31080, 0);
    expect(airBreakdownField(ATMOSPHERE_KPA, 1) / 1e6).toBeCloseTo(3.14, 1);
  });
  it("joins the two formulas without a jump", () => {
    expect(townsendVoltage(CROSSOVER_PD)).toBeCloseTo(measuredFitVoltage(CROSSOVER_PD), 6);
    expect(CROSSOVER_PD).toBeGreaterThan(1);
    expect(CROSSOVER_PD).toBeLessThan(4);
  });
  it("needs a stronger field over a smaller gap", () => {
    expect(airBreakdownField(ATMOSPHERE_KPA, 0.01)).toBeGreaterThan(2 * airBreakdownField(ATMOSPHERE_KPA, 1));
  });
});

describe("the avalanche", () => {
  it("replaces itself exactly at the breakdown voltage", () => {
    for (const [p, d] of [[1, 1], [0.5, 1], [0.2, 0.7]] as const) {
      expect(successors(townsendVoltage(p * d), p, d)).toBeCloseTo(1, 9);
    }
    expect(successors(700, 1, 1)).toBeLessThan(1);
    expect(successors(1000, 1, 1)).toBeGreaterThan(1);
    expect(successors(0, 1, 1)).toBe(0);
  });
  it("needs 1/γ + 1 electrons per starter", () => {
    expect(avalancheSize(townsendVoltage(1), 1, 1)).toBeCloseTo(1 + 1 / AIR_GAMMA, 6);
    expect(1 + 1 / AIR_GAMMA).toBeCloseTo(140, 0);
  });
});
