import { describe, expect, it } from "vitest";
import {
  CORE_RADIUS_M,
  EQUATOR_GRAVITY,
  POLE_GRAVITY,
  PREM_MASS,
  PREM_RADIUS_M,
  clockDrift,
  gravityAtRadius,
  gravityUniformEarth,
  massFromGravity,
  massInside,
  normalGravity,
  normalGravityAt,
} from "@/lib/physics/earth-gravity";
import { EQUATOR_ATTRACTION, EQUATOR_CENTRIFUGAL } from "@/lib/physics/earth-rotation";

describe("WGS 84 normal gravity", () => {
  it("has the published values at the equator and the poles", () => {
    expect(normalGravity(0)).toBe(EQUATOR_GRAVITY);
    expect(normalGravity(90)).toBeCloseTo(POLE_GRAVITY, 7);
    expect(normalGravity(-45)).toBe(normalGravity(45));
  });

  it("is close to standard gravity at 45°", () => {
    expect(normalGravity(45)).toBeCloseTo(9.8062, 4);
  });

  it("agrees with attraction minus centrifugal at the equator", () => {
    expect(EQUATOR_ATTRACTION - EQUATOR_CENTRIFUGAL).toBeCloseTo(EQUATOR_GRAVITY, 3);
  });

  it("agrees with the measured value at Potsdam (IGSN 71, 9.812602, about 80 m up)", () => {
    expect(Math.abs(normalGravityAt(52.38, 80) - 9.812602)).toBeLessThan(5e-4);
  });

  it("falls by 3.086e-6 m/s² for each metre near the ground", () => {
    expect((normalGravity(45) - normalGravityAt(45, 1)) * 1e6).toBeCloseTo(3.086, 2);
  });

  it("slows a Paris clock in Cayenne by about two minutes a day", () => {
    const drift = clockDrift(normalGravity(4.92), normalGravity(48.84));
    expect(drift).toBeLessThan(-120);
    expect(drift).toBeGreaterThan(-135);
  });
});

describe("gravity through the Earth (PREM)", () => {
  it("adds up to the mass of the Earth", () => {
    expect(PREM_MASS / 5.972e24).toBeCloseTo(1, 2);
    expect(massFromGravity(9.82) / 5.972e24).toBeCloseTo(1, 2);
  });

  it("peaks at the edge of the core at the published 10.68 m/s²", () => {
    expect(gravityAtRadius(CORE_RADIUS_M)).toBeCloseTo(10.68, 1);
    for (let r = 1e5; r <= 2e7; r += 5e4) {
      expect(gravityAtRadius(r)).toBeLessThanOrEqual(gravityAtRadius(CORE_RADIUS_M) + 1e-9);
    }
  });

  it("is zero at the centre and follows 1/r² outside", () => {
    expect(gravityAtRadius(0)).toBe(0);
    expect(gravityAtRadius(PREM_RADIUS_M)).toBeCloseTo(9.82, 2);
    expect(gravityAtRadius(2 * PREM_RADIUS_M)).toBeCloseTo(gravityAtRadius(PREM_RADIUS_M) / 4, 9);
    expect(massInside(3 * PREM_RADIUS_M)).toBe(PREM_MASS);
  });

  it("rises in a straight line in an Earth of one density", () => {
    expect(gravityUniformEarth(PREM_RADIUS_M / 2)).toBeCloseTo(gravityUniformEarth(PREM_RADIUS_M) / 2, 9);
  });
});
