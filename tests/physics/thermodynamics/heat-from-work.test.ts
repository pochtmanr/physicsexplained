import { describe, expect, it } from "vitest";
import {
  FOOT_POUND_J,
  HORSEPOWER_W,
  JOULES_PER_CALORIE_15C,
  JOULE_1850,
  JOULE_FALL_M,
  JOULE_THERMOMETER_STEP_K,
  JOULE_VESSEL_AS_WATER_KG,
  JOULE_WATER_KG,
  JOULE_WEIGHTS_KG,
  POUND_KG,
  RUMFORD_METAL_AS_WATER_KG,
  RUMFORD_RUN,
  RUMFORD_WATER_KG,
  celsiusToFahrenheit,
  fahrenheitDegreesToKelvin,
  fahrenheitToCelsius,
  footPoundsToJoulesPerCalorie,
  frictionHeating,
  heatInCalories,
  joulesPerCalorieFromReading,
  paddleRise,
  paddleWaterEquivalent,
  paddleWork,
  rumfordHeatCapacity,
  rumfordMeanPower,
  rumfordPublishedHeat,
  thermometerReading,
  timeToBoil,
} from "@/lib/physics/thermodynamics/heat-from-work";

describe("old units", () => {
  it("converts the foot-pound, the horsepower and Fahrenheit", () => {
    expect(FOOT_POUND_J).toBeCloseTo(1.3558179, 6);
    expect(HORSEPOWER_W).toBeCloseTo(745.7, 1);
    expect(fahrenheitToCelsius(32)).toBe(0);
    expect(fahrenheitToCelsius(212)).toBe(100);
    expect(fahrenheitToCelsius(60)).toBeCloseTo(15.56, 2);
    expect(fahrenheitToCelsius(210)).toBeCloseTo(98.89, 2);
    expect(celsiusToFahrenheit(fahrenheitToCelsius(107))).toBeCloseTo(107, 9);
    expect(fahrenheitDegreesToKelvin(180)).toBe(100);
  });

  it("turns Joule's 772.692 foot-pounds into 4.157 J per calorie", () => {
    // 772.692 × 1.3558179 J / (453.59237 g × 5/9 K) = 4.1573 J/(g·K)
    expect(footPoundsToJoulesPerCalorie(JOULE_1850.equivalentFootPounds)).toBeCloseTo(4.1573, 3);
    // within 1 % of the modern 15 °C calorie
    expect(Math.abs(footPoundsToJoulesPerCalorie(772.692) / JOULES_PER_CALORIE_15C - 1)).toBeLessThan(0.01);
    // his reading of Rumford, 1034 ft·lb, is a third too large
    expect(footPoundsToJoulesPerCalorie(JOULE_1850.rumfordFootPounds)).toBeCloseTo(5.563, 2);
  });
});

describe("Rumford's Experiment No. 3", () => {
  it("has the masses of the paper in SI", () => {
    expect(RUMFORD_WATER_KG).toBeCloseTo(8.514, 3);
    // 113.13 lb × 0.11 + 1.21 lb = 13.654 lb of water = 6.1935 kg
    expect(RUMFORD_METAL_AS_WATER_KG).toBeCloseTo(6.1935, 3);
    expect(rumfordHeatCapacity() / 1000).toBeCloseTo(61.57, 1);
  });

  it("gives about 5 MJ and 570 W", () => {
    // his own total, 26.58 lb through 180 °F
    expect(rumfordPublishedHeat() / 1e6).toBeCloseTo(5.047, 2);
    expect(rumfordPublishedHeat() / 9000).toBeCloseTo(560.8, 0);
    // water and metal through 150 °F in 150 minutes
    expect(rumfordMeanPower()).toBeCloseTo(570.1, 0);
    expect(rumfordMeanPower() / HORSEPOWER_W).toBeCloseTo(0.76, 2);
  });

  it("reproduces Joule's 1034 foot-pounds from one horse for 150 minutes", () => {
    const work = 33_000 * RUMFORD_RUN.boilMinutes; // ft·lb
    const heat = RUMFORD_RUN.iceColdWaterBoiledLb * 180; // lb·°F
    expect(work / heat).toBeCloseTo(1034.6, 0);
  });

  it("printed readings rise all the way and end at the boil", () => {
    const r = RUMFORD_RUN.readings;
    for (let i = 1; i < r.length; i++) expect(r[i].fahrenheit).toBeGreaterThan(r[i - 1].fahrenheit);
    expect(r[r.length - 1]).toEqual({ minutes: 150, fahrenheit: 210 });
  });
});

describe("heating at steady power", () => {
  const C = rumfordHeatCapacity();
  const start = fahrenheitToCelsius(60);
  const boil = fahrenheitToCelsius(210);
  const P = rumfordMeanPower();

  it("boils Rumford's water at 150 minutes at his mean power", () => {
    expect(timeToBoil(P, C, start, boil) / 60).toBeCloseTo(150, 6);
    expect(timeToBoil(0, C, start, boil)).toBe(Infinity);
    expect(timeToBoil(P, C, boil, boil)).toBe(0);
  });

  it("rises in a straight line, then stops at the boiling point", () => {
    const at = (min: number) => frictionHeating(min * 60, P, C, start, boil, RUMFORD_WATER_KG);
    expect(at(0).temperatureC).toBeCloseTo(start, 9);
    expect(at(75).temperatureC).toBeCloseTo((start + boil) / 2, 6);
    expect(at(75).boiling).toBe(false);
    expect(at(150).boiling).toBe(true);
    expect(at(240).temperatureC).toBe(boil);
    // 570.1 W × 5400 s / 2.26 MJ/kg = 1.362 kg of steam after 90 more minutes
    expect(at(240).steamKg).toBeCloseTo(1.362, 2);
    expect(at(240).heatJ).toBeCloseTo(P * 240 * 60, 3);
  });

  it("twice the power boils in half the time; no power never warms", () => {
    expect(timeToBoil(2 * P, C, start, boil)).toBeCloseTo(timeToBoil(P, C, start, boil) / 2, 6);
    const cold = frictionHeating(1e6, 0, C, start, boil, RUMFORD_WATER_KG);
    expect(cold.temperatureC).toBe(start);
    expect(cold.boiling).toBe(false);
  });

  it("cannot boil away more water than there is", () => {
    expect(frictionHeating(1e9, P, C, start, boil, RUMFORD_WATER_KG).steamKg).toBe(RUMFORD_WATER_KG);
  });

  it("rejects impossible inputs", () => {
    expect(() => frictionHeating(-1, P, C, start, boil, 1)).toThrow(RangeError);
    expect(() => timeToBoil(-1, C, start, boil)).toThrow(RangeError);
    expect(() => rumfordHeatCapacity(0)).toThrow(RangeError);
  });
});

describe("Joule's first series, 1850", () => {
  const run = { weightsKg: JOULE_WEIGHTS_KG, fallM: JOULE_FALL_M, drops: JOULE_1850.drops, waterKg: JOULE_WATER_KG };

  it("has the apparatus of the paper in SI", () => {
    expect(JOULE_WEIGHTS_KG).toBeCloseTo(26.318, 3); // 406 152 grains
    expect(JOULE_WEIGHTS_KG / 2 / POUND_KG).toBeCloseTo(29.01, 2); // "about 29 lbs. a piece"
    expect(JOULE_FALL_M).toBeCloseTo(1.6002, 4);
    expect(JOULE_WATER_KG).toBeCloseTo(6.041, 3);
    expect(JOULE_VESSEL_AS_WATER_KG).toBeCloseTo(0.2748, 4);
    expect(paddleWaterEquivalent(run)).toBeCloseTo(6.316, 3); // 97 470.2 grains
    expect(JOULE_THERMOMETER_STEP_K * 1000).toBeCloseTo(2.78, 2);
  });

  it("gives his work and his rise within 1 %", () => {
    // 20 × 26.318 kg × 9.80665 m/s² × 1.6002 m = 8260 J; Joule's corrected 6067.114 ft·lb = 8226 J
    expect(paddleWork(run)).toBeCloseTo(8260, -1);
    expect(paddleWork(run) / (JOULE_1850.workFootPounds * FOOT_POUND_J)).toBeCloseTo(1, 2);
    // 8260 J / (6.316 kg × 4186 J/(kg·K)) = 0.3124 K; Joule measured 0.563209 °F = 0.3129 K
    expect(paddleRise(run)).toBeCloseTo(0.3124, 3);
    expect(paddleRise(run) / fahrenheitDegreesToKelvin(JOULE_1850.riseF)).toBeCloseTo(1, 2);
  });

  it("his own figures give 773.64 foot-pounds", () => {
    const poundsOfWater = (paddleWaterEquivalent(run) / POUND_KG) * JOULE_1850.riseF;
    expect(JOULE_1850.workFootPounds / poundsOfWater).toBeCloseTo(JOULE_1850.equivalentInAirFootPounds, 1);
  });

  it("reads the thermometer in steps of 1/200 °F", () => {
    expect(thermometerReading(0.001)).toBe(0);
    expect(thermometerReading(0.002)).toBeCloseTo(JOULE_THERMOMETER_STEP_K, 12);
    expect(thermometerReading(0.3124) / JOULE_THERMOMETER_STEP_K).toBeCloseTo(112, 9);
    expect(() => thermometerReading(1, 0)).toThrow(RangeError);
  });

  it("recovers 4.186 J/cal from twenty drops, and badly from one", () => {
    const twenty = joulesPerCalorieFromReading(run)!;
    expect(Math.abs(twenty / JOULES_PER_CALORIE_15C - 1)).toBeLessThan(0.005);
    const one = joulesPerCalorieFromReading({ ...run, drops: 1 })!;
    // true rise 15.6 mK reads as 6 steps = 16.7 mK: 6 % low
    expect(one).toBeCloseTo(3.92, 1);
    // an exact thermometer gives c of water in J/(g·K), whatever the settings
    expect(joulesPerCalorieFromReading({ ...run, drops: 3, weightsKg: 7 }, 1e-12)).toBeCloseTo(4.186, 6);
  });

  it("shows nothing when the rise is under half a step", () => {
    const small = { weightsKg: 5, fallM: 0.5, drops: 1, waterKg: 9 };
    expect(paddleRise(small) * 1000).toBeCloseTo(0.632, 2);
    expect(joulesPerCalorieFromReading(small)).toBeNull();
  });

  it("counts calories as grams times kelvin", () => {
    expect(heatInCalories(1, 1)).toBe(1000);
    expect(heatInCalories(6.316, 0.3129)).toBeCloseTo(1976, 0);
  });

  it("rejects impossible inputs", () => {
    expect(() => paddleWork({ ...run, drops: -1 })).toThrow(RangeError);
    expect(() => paddleWaterEquivalent({ ...run, waterKg: 0 })).toThrow(RangeError);
  });
});
