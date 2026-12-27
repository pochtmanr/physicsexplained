import { describe, expect, it } from "vitest";
import {
  CALORIES,
  ENERGY_LADDER,
  EQUIVALENT_MEASUREMENTS,
  GREEN_PHOTON_J,
  ONE_JOULE_MASS_KG,
  THERMAL_ENERGY_300K_J,
  WATER_CP_TABLE,
  convertEnergy,
  degreeCalorie,
  equivalentError,
  heatToWarmWater,
  heightForEnergy,
  joulesPerCalorieToFootPounds,
  kilogramMetresToJoulesPerCalorie,
  liftWork,
  meanCalorieFromCurve,
  secondsOfPower,
  speedForEnergy,
  threeFigures,
  warmWater,
  waterRise,
  waterSpecificHeat,
  waterSpecificHeatMinimum,
  weightNewtons,
  withSiPrefix,
} from "@/lib/physics/thermodynamics/heat-units";

describe("energy units", () => {
  it("converts between joules, calories, kilowatt-hours and electronvolts", () => {
    expect(convertEnergy(1, "kcal", "J")).toBeCloseTo(4184, 9);
    expect(convertEnergy(1, "kWh", "kcal")).toBeCloseTo(860.4, 1);
    expect(convertEnergy(1, "J", "cal")).toBeCloseTo(0.239, 3);
    expect(convertEnergy(1, "J", "ftlb")).toBeCloseTo(0.737562, 5);
    expect(convertEnergy(1, "J", "eV")).toBeCloseTo(6.24151e18, -14);
    expect(convertEnergy(1, "Btu", "J")).toBeCloseTo(1055.056, 3);
    // 2000 food Calories a day.
    expect(convertEnergy(2000, "kcal", "J") / 1e6).toBeCloseTo(8.37, 2);
  });

  it("lists the named calories within 0.2 % of one another", () => {
    const values = CALORIES.map((c) => c.joules);
    expect(Math.min(...values)).toBe(4.1819);
    expect(Math.max(...values)).toBe(4.19002);
    expect(Math.max(...values) / Math.min(...values) - 1).toBeLessThan(0.002);
  });
});

describe("specific heat of water", () => {
  it("returns the table values and joins them with straight lines", () => {
    expect(WATER_CP_TABLE).toHaveLength(21);
    expect(waterSpecificHeat(0)).toBe(4.2194);
    expect(waterSpecificHeat(20)).toBe(4.184);
    expect(waterSpecificHeat(100)).toBe(4.2156);
    expect(waterSpecificHeat(17.5)).toBeCloseTo((4.1884 + 4.184) / 2, 9);
    expect(() => waterSpecificHeat(-1)).toThrow(RangeError);
    expect(() => waterSpecificHeat(101)).toThrow(RangeError);
  });

  it("has its minimum near 35 to 37 °C", () => {
    const min = waterSpecificHeatMinimum();
    expect(min.celsius).toBe(35);
    expect(min.value).toBe(4.1793);
  });

  it("integrates the curve", () => {
    // One piece: a trapezoid by hand.
    expect(heatToWarmWater(1, 0, 5)).toBeCloseTo(((4.2194 + 4.205) / 2) * 5, 9);
    expect(heatToWarmWater(2, 10, 20)).toBeCloseTo(2 * (((4.1951 + 4.1884) / 2) * 5 + ((4.1884 + 4.184) / 2) * 5), 9);
    expect(heatToWarmWater(1, 20, 10)).toBeCloseTo(-heatToWarmWater(1, 10, 20), 9);
    expect(heatToWarmWater(1, 30, 30)).toBe(0);
    // The mean calorie of NIST SP 811 is 4.19002 J; the modern curve gives the same to 0.1 %.
    expect(meanCalorieFromCurve()).toBeCloseTo(4.19, 2);
    expect(Math.abs(meanCalorieFromCurve() / 4.19002 - 1)).toBeLessThan(0.001);
    // Boiling a litre from 20 °C: about 335 kJ.
    expect(heatToWarmWater(1000, 20, 100) / 1000).toBeCloseTo(335, 0);
  });

  it("gives a calorie that depends on where the degree is taken", () => {
    expect(degreeCalorie(15)).toBeCloseTo(4.1884, 3);
    expect(degreeCalorie(20)).toBeCloseTo(4.184, 3);
    expect(degreeCalorie(0.5)).toBeGreaterThan(degreeCalorie(35));
    // Within 0.1 % of the historical 15 °C and 20 °C calories.
    expect(Math.abs(degreeCalorie(15) / 4.1858 - 1)).toBeLessThan(0.001);
    expect(Math.abs(degreeCalorie(20) / 4.1819 - 1)).toBeLessThan(0.001);
    // The whole spread from the coldest degree to the least is under 1 %.
    expect(degreeCalorie(0.5) / degreeCalorie(35) - 1).toBeCloseTo(0.0094, 3);
  });
});

describe("one joule", () => {
  it("lifts 102 g through one metre", () => {
    expect(ONE_JOULE_MASS_KG * 1000).toBeCloseTo(101.97, 2);
    expect(liftWork(ONE_JOULE_MASS_KG, 1)).toBeCloseTo(1, 12);
    expect(weightNewtons(1)).toBeCloseTo(9.80665, 9);
    expect(liftWork(70, 100)).toBeCloseTo(68_647, 0);
    expect(heightForEnergy(1, 1)).toBeCloseTo(0.102, 3);
    expect(() => heightForEnergy(1, 0)).toThrow(RangeError);
  });

  it("warms a gram of water by a quarter of a degree", () => {
    expect(waterRise(1, 1)).toBeCloseTo(0.2389, 4);
    expect(waterRise(4186, 1000)).toBeCloseTo(1, 12);
  });

  it("moves a mass and runs a lamp", () => {
    expect(speedForEnergy(1, 2)).toBeCloseTo(1, 12);
    expect(speedForEnergy(1, 0.056)).toBeCloseTo(5.98, 2);
    expect(secondsOfPower(3.6e6, 1000)).toBe(3600);
  });
});

describe("energy ladder", () => {
  it("runs from the largest to the smallest", () => {
    const values = ENERGY_LADDER.map((m) => m.joules);
    expect([...values].sort((a, b) => b - a)).toEqual(values);
    expect(new Set(ENERGY_LADDER.map((m) => m.key)).size).toBe(ENERGY_LADDER.length);
  });

  it("has the constants right", () => {
    expect(GREEN_PHOTON_J).toBeCloseTo(3.61e-19, 21);
    expect(THERMAL_ENERGY_300K_J).toBeCloseTo(4.14e-21, 23);
  });

  it("writes values with prefixes and powers of ten", () => {
    expect(withSiPrefix(3.6e6, "J")).toBe("3.6 MJ");
    expect(withSiPrefix(3.828e26, "J")).toBe("383 YJ");
    expect(withSiPrefix(4.14e-21, "J")).toBe("4.14 zJ");
    expect(withSiPrefix(999.7, "J")).toBe("1 kJ");
    expect(withSiPrefix(1, "J")).toBe("1 J");
    expect(threeFigures(0.239)).toBe("0.239");
    expect(threeFigures(8604.2)).toBe("8,600");
    expect(threeFigures(1.6e-7)).toBe("1.6 × 10⁻⁷");
    expect(threeFigures(9.149e25)).toBe("9.15 × 10²⁵");
    expect(threeFigures(9.999e25)).toBe("1 × 10²⁶");
  });
});

describe("mechanical equivalent, as published", () => {
  const by = (key: string) => EQUIVALENT_MEASUREMENTS.find((m) => m.key === key)!;

  it("turns the published figures into joules per calorie", () => {
    expect(kilogramMetresToJoulesPerCalorie(365)).toBeCloseTo(3.579, 3);
    expect(kilogramMetresToJoulesPerCalorie(425)).toBeCloseTo(4.168, 3);
    expect(EQUIVALENT_MEASUREMENTS).toHaveLength(10);
    expect(by("magneto").joulesPerCalorie).toBeCloseTo(4.509, 3);
    expect(by("tubes").joulesPerCalorie).toBeCloseTo(4.143, 3);
    expect(by("water1850").joulesPerCalorie).toBeCloseTo(4.157, 3);
    expect(by("rumford").joulesPerCalorie).toBeCloseTo(5.563, 3);
    expect(joulesPerCalorieToFootPounds(by("water1850").joulesPerCalorie)).toBeCloseTo(772.692, 6);
    // Today's 4.186 J/cal in Joule's unit.
    expect(joulesPerCalorieToFootPounds(4.186)).toBeCloseTo(778.0, 1);
  });

  it("places Joule's 1850 value 0.7 % below today's and Mayer's first 14.5 % below", () => {
    expect(equivalentError(by("water1850").joulesPerCalorie)).toBeCloseTo(-0.0068, 4);
    expect(equivalentError(by("mayer1842").joulesPerCalorie)).toBeCloseTo(-0.145, 3);
    expect(equivalentError(by("rumford").joulesPerCalorie)).toBeCloseTo(0.329, 3);
  });

  it("is in order of publication", () => {
    const years = EQUIVALENT_MEASUREMENTS.map((m) => m.year);
    expect([...years].sort((a, b) => a - b)).toEqual(years);
  });
});

describe("water warmed by heat and by work", () => {
  it("adds the two and cannot tell them apart", () => {
    const heated = warmWater(300, 200, 0, 0.25, 20);
    const stirred = warmWater(300, 0, 200, 0.25, 20);
    expect(heated.heatJ).toBe(60_000);
    expect(stirred.workJ).toBe(60_000);
    expect(heated.temperatureC).toBeCloseTo(77.33, 2);
    expect(stirred.temperatureC).toBe(heated.temperatureC);
    expect(stirred.internalJ).toBe(heated.internalJ);
    const both = warmWater(300, 120, 80, 0.25, 20);
    expect(both.temperatureC).toBeCloseTo(heated.temperatureC, 12);
    expect(both.heatJ + both.workJ).toBe(both.internalJ);
  });

  it("stops at the boiling point", () => {
    const state = warmWater(600, 300, 300, 0.25, 20);
    expect(state.boiling).toBe(true);
    expect(state.temperatureC).toBe(100);
    // 360 kJ in, 83.7 kJ to reach 100 °C, the rest boils 0.122 kg.
    expect(state.steamKg).toBeCloseTo((360_000 - 0.25 * 4186 * 80) / 2_260_000, 9);
    expect(warmWater(0, 300, 300, 0.25, 20).temperatureC).toBe(20);
    expect(() => warmWater(1, -1, 0, 0.25, 20)).toThrow(RangeError);
  });
});
