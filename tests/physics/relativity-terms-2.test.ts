import { describe, expect, it } from "vitest";
import {
  AETHER_SEARCHES, EARTH_BETA, aetherAgrees, aetherPrediction, flowLineHeight, fresnelDrag, roundTripSpeed, speedInWind, windLimit,
} from "@/lib/physics/aether-terms";
import {
  ABERRATION_STARS, aberrationConstant, aberrationShift, eclipticCoordinates, lightOffAxis, parallaxShift, sunLongitude,
  telescopeTilt, tiltInStarFrame,
} from "@/lib/physics/stellar-aberration";
import {
  fabryPerotTransmission, finesse, finesseCoefficient, fringesPassed, peakWidth, ringBrightness, twoBeamBrightness,
} from "@/lib/physics/two-beam-instruments";
import { measuredX, photographedX, terrellAngle } from "@/lib/physics/moving-shape";

describe("aether", () => {
  it("gives the published predictions", () => {
    expect(Math.abs(aetherPrediction("still", "fringe") - 0.4)).toBeLessThan(0.01);
    expect(fresnelDrag(1.33)).toBeCloseTo(0.435, 3);
    expect(fresnelDrag(1)).toBe(0);
    expect(aetherPrediction("still", "aberration")).toBeCloseTo(20.49, 2);
  });
  it("lets only relativity pass all three tests", () => {
    const passes = (m: "still" | "carried" | "partial" | "none") =>
      (["aberration", "water", "fringe"] as const).map((x) => aetherAgrees(m, x));
    expect(passes("still")).toEqual([true, false, false]);
    expect(passes("carried")).toEqual([false, false, true]);
    expect(passes("partial")).toEqual([true, true, false]);
    expect(passes("none")).toEqual([true, true, true]);
  });
  it("bends the flow around a carried region and leaves it straight far away", () => {
    expect(flowLineHeight(0, 0.0001, 1)).toBeCloseTo(1, 3);
    expect(flowLineHeight(1000, 0.7, 1)).toBeCloseTo(0.7, 5);
    const y = flowLineHeight(0.5, 0.6, 1);
    expect(y * (1 - 1 / (0.25 + y * y))).toBeCloseTo(0.6, 9);
    expect(flowLineHeight(0.5, -0.6, 1)).toBeCloseTo(-y, 9);
  });
  it("adds the wind by the Galilean rule", () => {
    expect(speedInWind(0.3, 0)).toBeCloseTo(0.7, 12);
    expect(speedInWind(0.3, Math.PI)).toBeCloseTo(1.3, 12);
    expect(speedInWind(0.3, Math.PI / 2)).toBeCloseTo(Math.sqrt(0.91), 12);
    expect(roundTripSpeed(0.3, 0)).toBeCloseTo(0.91, 12); // 1 − β²
    expect(roundTripSpeed(0.3, Math.PI / 2)).toBeCloseTo(Math.sqrt(0.91), 12);
    expect(speedInWind(0, 1)).toBe(1);
  });
  it("has a first-order effect one way and a second-order effect there and back", () => {
    expect(1 - speedInWind(EARTH_BETA, 0)).toBeCloseTo(9.93e-5, 7);
    const between = roundTripSpeed(EARTH_BETA, Math.PI / 2) - roundTripSpeed(EARTH_BETA, 0);
    expect(between / (EARTH_BETA ** 2 / 2)).toBeCloseTo(1, 3);
  });
  it("turns limits on the shift into limits on the wind", () => {
    const by = (id: string) => windLimit(AETHER_SEARCHES.find((s) => s.id === id)!) / 1000;
    expect(by("michelsonMorley")).toBeCloseTo(4.74, 2);
    expect(by("joos")).toBeCloseTo(1.55, 2);
    expect(by("michelson1881")).toBeCloseTo(21.2, 1);
  });
});

describe("stellar aberration", () => {
  it("has the constant of 20.5 arcseconds", () => {
    expect(aberrationConstant(29789)).toBeCloseTo(20.496, 2);
  });
  it("tilts the telescope so that the light stays on the axis", () => {
    for (const b of [0, 0.1, 0.3, 0.5]) expect(lightOffAxis(1, telescopeTilt(b), b)).toBeCloseTo(0, 12);
    expect((telescopeTilt(0.5) * 180) / Math.PI).toBeCloseTo(30, 10);
    expect(Math.tan(tiltInStarFrame(telescopeTilt(0.5), 0.5))).toBeCloseTo(0.5, 12);
    expect(lightOffAxis(1, 0, 0.5)).toBeCloseTo(0.5, 12);
  });
  it("finds Eltanin near the pole of the ecliptic", () => {
    const { lon, lat } = eclipticCoordinates(ABERRATION_STARS.eltanin.ra, ABERRATION_STARS.eltanin.dec);
    expect(lat).toBeCloseTo(74.9, 1);
    expect(lon).toBeGreaterThan(265);
    expect(lon).toBeLessThan(270);
    expect(eclipticCoordinates(90, 23.4393).lat).toBeCloseTo(0, 8);
  });
  it("sends Eltanin farthest south in March and north in September, as Bradley saw", () => {
    const { lon, lat } = eclipticCoordinates(ABERRATION_STARS.eltanin.ra, ABERRATION_STARS.eltanin.dec);
    const north = (m: number) => aberrationShift(lon, lat, sunLongitude(m)).north;
    expect(north(2.6)).toBeCloseTo(-19.8, 1);
    expect(north(8.6)).toBeCloseTo(19.8, 1);
    expect(Math.abs(north(11.6))).toBeLessThan(1);
  });
  it("keeps parallax a quarter of a year out of step", () => {
    const a = aberrationShift(0, 90, 130, 1);
    const p = parallaxShift(0, 90, 130, 1);
    expect(a.along * p.along + a.north * p.north).toBeCloseTo(0, 12);
    expect(parallaxShift(0, 60, 180, 1).north).toBeCloseTo(Math.sin(Math.PI / 3), 12);
  });
});

describe("two-beam and many-beam instruments", () => {
  it("passes one fringe for half a wavelength of mirror travel", () => {
    expect(fringesPassed(316.4, 632.8)).toBeCloseTo(1, 12);
    expect(twoBeamBrightness(0, 633)).toBe(1);
    expect(twoBeamBrightness(316.5, 633)).toBeCloseTo(0, 12);
    expect(ringBrightness(633, 0, 633)).toBeCloseTo(1, 12);
  });
  it("sharpens the peaks of a Fabry–Pérot", () => {
    expect(finesseCoefficient(0.9)).toBeCloseTo(360, 8);
    expect(finesse(0.9)).toBeCloseTo(29.8, 1);
    expect(fabryPerotTransmission(500, 500, 0.9)).toBeCloseTo(1, 9);
    expect(fabryPerotTransmission(125, 500, 0.9)).toBeCloseTo(1 / 361, 9);
    const w = peakWidth(500, 0.9);
    expect(fabryPerotTransmission(w / 2, 500, 0.9)).toBeCloseTo(0.5, 9);
    expect(250 / w).toBeCloseTo(finesse(0.9), 0);
  });
});

describe("shape of a passing body", () => {
  it("shows a photograph equal to a resting body turned by arcsin β", () => {
    for (const b of [0, 0.4, 0.8, 0.99]) {
      const a = terrellAngle(b);
      for (const p of [{ x: 0.5, y: 0, z: -0.5 }, { x: -0.5, y: 0.5, z: 0.5 }]) {
        expect(photographedX(p, b)).toBeCloseTo(p.x * Math.cos(a) - p.z * Math.sin(a), 12);
      }
    }
  });
  it("contracts the shape taken at one moment", () => {
    expect(measuredX({ x: 1, y: 0, z: 0 }, 0.8)).toBeCloseTo(0.6, 12);
  });
  it("keeps the outline of a sphere round in the photograph", () => {
    let widest = 0;
    for (let i = 0; i < 3600; i++) {
      const q = (i * Math.PI) / 1800;
      widest = Math.max(widest, photographedX({ x: Math.cos(q), y: 0, z: Math.sin(q) }, 0.9));
    }
    expect(widest).toBeCloseTo(1, 5);
  });
});
