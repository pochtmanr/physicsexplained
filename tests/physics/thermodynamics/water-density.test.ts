import { describe, expect, it } from "vitest";
import {
  WATER_DENSEST_C,
  WATER_MAX_DENSITY,
  waterDensity,
  waterExpansionCoefficient,
  waterVolumePerKilogram,
} from "@/lib/physics/thermodynamics/water-density";

describe("density of water, 0 °C to 40 °C", () => {
  it("reproduces handbook values", () => {
    expect(waterDensity(0)).toBeCloseTo(999.84, 2);
    expect(waterDensity(4)).toBeCloseTo(999.97, 2);
    expect(waterDensity(10)).toBeCloseTo(999.7, 2);
    expect(waterDensity(20)).toBeCloseTo(998.21, 2);
    expect(waterDensity(25)).toBeCloseTo(997.05, 2);
    expect(waterDensity(40)).toBeCloseTo(992.22, 2);
  });

  it("is densest at 3.98 °C", () => {
    expect(WATER_DENSEST_C).toBeCloseTo(3.983, 3);
    expect(waterDensity(WATER_DENSEST_C)).toBe(WATER_MAX_DENSITY);
    expect(WATER_MAX_DENSITY).toBeCloseTo(999.975, 3);
    for (const t of [0, 2, 3.9, 4.1, 8, 20]) expect(waterDensity(t)).toBeLessThan(WATER_MAX_DENSITY);
  });

  it("has an expansion coefficient that changes sign at the densest point", () => {
    expect(waterExpansionCoefficient(WATER_DENSEST_C)).toBeCloseTo(0, 12);
    expect(waterExpansionCoefficient(0)).toBeLessThan(0);
    expect(waterExpansionCoefficient(0) * 1e6).toBeCloseTo(-68, 0);
    // Published value at 20 °C: 207 × 10⁻⁶ /K.
    expect(waterExpansionCoefficient(20) * 1e6).toBeCloseTo(207, 0);
  });

  it("agrees with a finite difference of the density", () => {
    for (const t of [1, 3.983035, 10, 20, 35]) {
      const h = 1e-4;
      const numeric = -(waterDensity(t + h) - waterDensity(t - h)) / (2 * h) / waterDensity(t);
      expect(waterExpansionCoefficient(t)).toBeCloseTo(numeric, 9);
    }
  });

  it("gives the volume of a kilogram", () => {
    expect(waterVolumePerKilogram(4)).toBeCloseTo(1000.03, 2);
    expect(waterVolumePerKilogram(20)).toBeCloseTo(1001.8, 1);
  });

  it("refuses temperatures outside its range", () => {
    expect(() => waterDensity(-1)).toThrow(RangeError);
    expect(() => waterDensity(41)).toThrow(RangeError);
  });
});
