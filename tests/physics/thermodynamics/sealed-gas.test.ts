import { describe, expect, it } from "vitest";
import {
  AIR_ATTRACTION,
  JOULE_1845,
  JOULE_RUN,
  cloudBaseKm,
  dewPoint,
  dryLapseRate,
  freeExpansionCooling,
  gasSoundSpeed,
  jouleMoles,
  jouleResult,
  jouleStateAt,
  risingAir,
} from "@/lib/physics/thermodynamics/sealed-gas";
import { R_GAS } from "@/lib/physics/thermodynamics/calorimetry";

describe("rising air", () => {
  it("cools by 9.8 K per kilometre, from Mg/C_P", () => {
    expect(dryLapseRate()).toBeCloseTo(9.76, 2);
  });
  it("has the dew point of the tables", () => {
    // Saturation pressure 2.985 kPa at 24 °C; half of it, 1.49 kPa, belongs to 12.9 °C.
    expect(dewPoint(24, 0.5)).toBeCloseTo(12.9, 1);
    expect(dewPoint(24, 1)).toBeCloseTo(24, 6);
  });
  it("meets the dew point 125 m higher for each kelvin of spread", () => {
    expect(cloudBaseKm(24, 16)).toBeCloseTo(1, 10);
    expect(cloudBaseKm(24, 24)).toBe(0);
  });
  it("is continuous at the cloud base and cools more slowly above it", () => {
    const below = risingAir(24, 16, 1 - 1e-9);
    const at = risingAir(24, 16, 1);
    expect(below.temperature).toBeCloseTo(at.temperature, 6);
    expect(below.dewPoint).toBeCloseTo(at.dewPoint, 6);
    expect([below.condensing, at.condensing]).toEqual([false, true]);
    expect(at.temperature - risingAir(24, 16, 2).temperature).toBeCloseTo(6, 10);
    expect(risingAir(24, 16, 2).temperature).toBeGreaterThan(risingAir(24, 16, 2).dry);
  });
  it("swells as it rises", () => {
    expect(risingAir(24, 16, 0).volume).toBe(1);
    expect(risingAir(24, 16, 4).volume).toBeCloseTo(1.46, 1);
  });
});

it("gives the measured speed of sound with γ, and Newton's value without it", () => {
  expect(gasSoundSpeed(1.4, 273.15)).toBeCloseTo(331.3, 0);
  expect(gasSoundSpeed(1, 273.15)).toBeCloseTo(280.0, 0);
});

describe("Joule's free expansion", () => {
  it("leaves an ideal gas and its water alone", () => {
    expect(Math.abs(jouleResult(0).gas)).toBe(0);
    expect(jouleResult(0).steps).toBe(0);
  });
  it("cools air by about 3 K and the water by about 4 mK", () => {
    expect(jouleMoles()).toBeCloseTo(2.075, 2);
    expect(jouleResult(AIR_ATTRACTION).gas).toBeCloseTo(-3.03, 2);
    expect(jouleResult(AIR_ATTRACTION).water).toBeCloseTo(-0.00417, 4);
    expect(jouleResult(AIR_ATTRACTION).steps).toBeCloseTo(1.5, 1);
    expect(jouleResult(AIR_ATTRACTION, 1e-9).water).toBeCloseTo(jouleResult(AIR_ATTRACTION).gas, 6);
  });
  it("agrees with Tatum's CO₂ example, 0.27 K for one mole doubling from 24.06 L", () => {
    expect(freeExpansionCooling(0.37, 28.786, 1, 0.02406, 0.04812)).toBeCloseTo(-0.267, 3);
  });
  it("keeps the energy of an ideal gas during the rush", () => {
    const { v1, v2, p1, t0 } = JOULE_1845;
    for (const t of [1, 2, 3, JOULE_RUN.open + JOULE_RUN.rush]) {
      const s = jouleStateAt(t, 0);
      expect(s.p1 * v1 + s.p2 * v2).toBeCloseTo(p1 * v1, 6);
      expect(s.t1).toBeLessThan(t0);
      expect(s.t2!).toBeGreaterThan(t0);
      const n = (s.p1 * v1) / (R_GAS * s.t1) + (s.p2 * v2) / (R_GAS * s.t2!);
      expect(n).toBeCloseTo(jouleMoles(), 6);
    }
  });
  it("ends at one temperature", () => {
    const end = jouleStateAt(60, AIR_ATTRACTION, 0.01);
    expect(end.t1).toBeCloseTo(end.t2!, 6);
    expect(end.t1 - JOULE_1845.t0).toBeCloseTo(end.water, 6);
    expect(jouleStateAt(0, AIR_ATTRACTION).t2).toBeNull();
  });
});
