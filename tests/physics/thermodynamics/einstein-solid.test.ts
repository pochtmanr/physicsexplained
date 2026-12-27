import { describe, expect, it } from "vitest";
import { THREE_R } from "@/lib/physics/thermodynamics/heat-capacity";
import {
  EINSTEIN_SOLIDS,
  EINSTEIN_TO_DEBYE,
  ROOM_TEMPERATURE,
  einsteinMolarHeat,
  einsteinRatio,
  einsteinSolid,
  measuredMolarHeat,
  temperatureForRatio,
} from "@/lib/physics/thermodynamics/einstein-solid";

describe("Einstein's model of a solid", () => {
  it("converts Debye temperatures by the cube root of π/6", () => {
    expect(EINSTEIN_TO_DEBYE).toBeCloseTo(0.806, 3);
    expect(einsteinSolid("lead").theta).toBeCloseTo(84.6, 1);
    expect(einsteinSolid("copper").theta).toBeCloseTo(276.5, 1);
    expect(einsteinSolid("aluminium").theta).toBeCloseTo(345.0, 1);
    expect(einsteinSolid("diamond").theta).toBe(1320);
  });

  it("has the right limits: nothing at absolute zero, 3R far above θ", () => {
    expect(einsteinRatio(0, 300)).toBe(0);
    expect(einsteinRatio(1, 300)).toBeLessThan(1e-100);
    expect(einsteinRatio(30000, 300)).toBeCloseTo(1, 4);
    expect(einsteinMolarHeat(30000, 300)).toBeCloseTo(THREE_R, 2);
  });

  it("matches a hand calculation at T = θ: x²eˣ/(eˣ−1)² with x = 1 is 0.9207", () => {
    // e / (e − 1)² = 2.71828 / 2.95249 = 0.92067
    expect(einsteinRatio(500, 500)).toBeCloseTo(0.92067, 4);
    // x = 2: 4·e² / (e² − 1)² = 29.556 / 40.820 = 0.7241
    expect(einsteinRatio(250, 500)).toBeCloseTo(0.7241, 3);
  });

  it("depends on T/θ alone", () => {
    expect(einsteinRatio(100, 400)).toBeCloseTo(einsteinRatio(330, 1320), 12);
  });

  it("gives diamond a quarter of 3R at room temperature, close to the measured 6.1", () => {
    const model = einsteinMolarHeat(ROOM_TEMPERATURE, einsteinSolid("diamond").theta);
    expect(model).toBeCloseTo(5.98, 1);
    expect(measuredMolarHeat("diamond")).toBeCloseTo(6.11, 2);
    expect(Math.abs(model - measuredMolarHeat("diamond"))).toBeLessThan(0.2);
  });

  it("puts the metals within 8% of 3R at room temperature, a little under the measured values", () => {
    for (const id of ["lead", "copper", "aluminium"] as const) {
      const model = einsteinMolarHeat(ROOM_TEMPERATURE, einsteinSolid(id).theta);
      expect(model / THREE_R).toBeGreaterThan(0.89);
      expect(model).toBeLessThan(measuredMolarHeat(id));
    }
    expect(einsteinMolarHeat(ROOM_TEMPERATURE, einsteinSolid("lead").theta)).toBeCloseTo(24.78, 1);
    expect(einsteinMolarHeat(ROOM_TEMPERATURE, einsteinSolid("copper").theta)).toBeCloseTo(23.2, 1);
    expect(einsteinMolarHeat(ROOM_TEMPERATURE, einsteinSolid("aluminium").theta)).toBeCloseTo(22.3, 1);
  });

  it("finds the temperature for a given share of 3R", () => {
    expect(temperatureForRatio(0.5, 1000) / 1000).toBeCloseTo(0.336, 2);
    expect(temperatureForRatio(0.9, 1000) / 1000).toBeCloseTo(0.885, 2);
    for (const s of EINSTEIN_SOLIDS) {
      expect(einsteinRatio(temperatureForRatio(0.9, s.theta), s.theta)).toBeCloseTo(0.9, 9);
    }
    expect(() => temperatureForRatio(1, 300)).toThrow(RangeError);
  });

  it("is sorted from the softest lattice to the stiffest", () => {
    const thetas = EINSTEIN_SOLIDS.map((s) => s.theta);
    expect(thetas).toEqual([...thetas].sort((a, b) => a - b));
  });
});
