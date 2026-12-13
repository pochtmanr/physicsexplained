import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  EARTH_RADIUS_KM,
  SPACECRAFT,
  SPACECRAFT_IDS,
  circularPeriodSeconds,
  displayRadius,
  earthRotation,
  eccentricAnomaly,
  eccentricity,
  meanAltitudeKm,
  orbitState,
  periodSeconds,
  radiusAtTrueAnomalyKm,
  semiMajorAxisKm,
} from "./spacecraft";

describe("spacecraft orbits", () => {
  it("reproduces the historical orbital periods from altitude alone", () => {
    expect(periodSeconds(SPACECRAFT["sputnik-1"]) / 60).toBeCloseTo(96.2, 0);
    expect(periodSeconds(SPACECRAFT["explorer-1"]) / 60).toBeCloseTo(114.8, 0);
    expect(periodSeconds(SPACECRAFT["tiros-1"]) / 60).toBeCloseTo(99.2, 0);
    expect(periodSeconds(SPACECRAFT["vostok-1"]) / 60).toBeCloseTo(89.1, 0);
    // Published mission cards often quote ~158 min; Kepler from the listed altitudes is ~161.
    expect(periodSeconds(SPACECRAFT["telstar-1"]) / 60).toBeCloseTo(161, 0);
    expect(periodSeconds(SPACECRAFT.hubble) / 60).toBeCloseTo(95.3, 0);
    expect(periodSeconds(SPACECRAFT.iss) / 60).toBeCloseTo(92.8, 0);
    expect(periodSeconds(SPACECRAFT.envisat) / 60).toBeCloseTo(100.6, 0);
  });

  it("solves Kepler's equation", () => {
    for (const e of [0, 0.05, 0.3, 0.7]) {
      for (const M of [0.1, 1, 2.5, 4, 6]) {
        const E = eccentricAnomaly(M, e);
        expect(E - e * Math.sin(E)).toBeCloseTo(M, 9);
      }
    }
  });

  it.each(SPACECRAFT_IDS)("%s stays between perigee and apogee and returns after one period", (id) => {
    const craft = SPACECRAFT[id];
    const period = periodSeconds(craft);
    let lowest = Infinity;
    let highest = -Infinity;
    for (let i = 0; i < 400; i++) {
      const state = orbitState(craft, (period * i) / 400);
      lowest = Math.min(lowest, state.altitudeKm);
      highest = Math.max(highest, state.altitudeKm);
      expect(Math.hypot(...state.direction)).toBeCloseTo(1, 9);
      // No point of the orbit is further from the equator than its inclination.
      const latitude = (Math.asin(state.direction[1]) * 180) / Math.PI;
      expect(Math.abs(latitude)).toBeLessThanOrEqual(craft.inclinationDeg + 1e-6);
    }
    expect(lowest).toBeCloseTo(craft.perigeeKm, 0);
    expect(highest).toBeCloseTo(craft.apogeeKm, 0);

    const start = orbitState(craft, 0);
    const again = orbitState(craft, period);
    expect(again.direction[0]).toBeCloseTo(start.direction[0], 6);
    expect(again.direction[1]).toBeCloseTo(start.direction[1], 6);
    expect(again.direction[2]).toBeCloseTo(start.direction[2], 6);
  });

  it("moves fastest at perigee (Kepler's second law)", () => {
    const sputnik = SPACECRAFT["sputnik-1"];
    const period = periodSeconds(sputnik);
    const perigee = orbitState(sputnik, -sputnik.phase * period);
    const apogee = orbitState(sputnik, (0.5 - sputnik.phase) * period);
    expect(perigee.altitudeKm).toBeCloseTo(sputnik.perigeeKm, 3);
    expect(apogee.altitudeKm).toBeCloseTo(sputnik.apogeeKm, 3);
    expect(perigee.speedKmS).toBeGreaterThan(apogee.speedKmS);
    expect(perigee.speedKmS).toBeCloseTo(8.0, 1);
    expect(eccentricity(sputnik)).toBeCloseTo(0.052, 3);
  });

  it("scales altitude for display and turns Earth once a sidereal day", () => {
    expect(displayRadius(0, 5)).toBe(1);
    expect(displayRadius(EARTH_RADIUS_KM, 1)).toBe(2);
    expect(displayRadius(637.1, 3)).toBeCloseTo(1.3, 9);
    expect(earthRotation(86164.1)).toBeCloseTo(Math.PI * 2, 9);
  });

  it("reports true anomaly and radius at perigee and apogee", () => {
    const sputnik = SPACECRAFT["sputnik-1"];
    const period = periodSeconds(sputnik);
    const atPerigee = orbitState(sputnik, -sputnik.phase * period);
    expect(atPerigee.trueAnomalyRad).toBeCloseTo(0, 3);
    expect(radiusAtTrueAnomalyKm(sputnik, 0)).toBeCloseTo(EARTH_RADIUS_KM + sputnik.perigeeKm, 3);
    expect(radiusAtTrueAnomalyKm(sputnik, Math.PI)).toBeCloseTo(EARTH_RADIUS_KM + sputnik.apogeeKm, 3);
  });

  it("matches circular period to Kepler period for nearly circular craft", () => {
    const hubble = SPACECRAFT.hubble;
    const meanAlt = meanAltitudeKm(hubble);
    expect(circularPeriodSeconds(meanAlt)).toBeCloseTo(periodSeconds(hubble), 0);
    expect(semiMajorAxisKm(hubble)).toBeCloseTo(EARTH_RADIUS_KM + meanAlt, 6);
  });
});

describe("craft photos", () => {
  it("every craft's photo exists", () => {
    for (const id of SPACECRAFT_IDS) {
      const file = path.join(process.cwd(), "public", SPACECRAFT[id].imageSrc);
      expect(existsSync(file), file).toBe(true);
    }
  });
});
