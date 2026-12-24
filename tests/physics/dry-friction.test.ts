import { describe, expect, it } from "vitest";
import {
  CUBE_WEIGHT, GALTON_MEANS, MPH, STEEL_HARDNESS, brakeCoefficient, brakeStop, brakingAt, contactWidth,
  faceLevel, hillHeights, slideStop, slidingAt, staticAfterRest, trueContactArea,
} from "@/lib/physics/dry-friction";

describe("true contact", () => {
  it("carries a 77 N steel cube on 0.05 mm²", () => {
    expect(CUBE_WEIGHT).toBeCloseTo(77, 0);
    expect(trueContactArea(CUBE_WEIGHT, STEEL_HARDNESS) * 1e6).toBeCloseTo(0.0513, 3);
  });
  it("sinks the face until the cut hills add up to the wanted width", () => {
    for (const count of [12, 40]) {
      const hills = hillHeights(count);
      for (const w of [0.5, 2, 4]) expect(contactWidth(hills, faceLevel(hills, w))).toBeCloseTo(w, 6);
    }
  });
});

describe("static friction after a rest (Coulomb)", () => {
  it("passes through the readings and interpolates in log time", () => {
    expect(staticAfterRest("elm", 0.5)).toBeCloseTo(356 / 1650, 9);
    expect(staticAfterRest("elm", 600)).toBeCloseTo(0.458, 3);
    expect(staticAfterRest("ironOak", 345600)).toBeCloseTo(0.206, 3);
    expect(staticAfterRest("ironOak", Math.sqrt(0.5 * 10))).toBeCloseTo(127.5 / 1650, 9);
    expect(staticAfterRest("iron", 1000)).toBeCloseTo(124 / 450, 9);
  });
});

describe("brake blocks (Galton)", () => {
  it("has a fit within 0.01 of the measured means, 60 mph left out as in the book", () => {
    for (const [mph, mu] of GALTON_MEANS.filter(([m]) => m < 60)) {
      expect(Math.abs(brakeCoefficient(mph * MPH) - mu), `${mph}`).toBeLessThan(0.0105);
    }
    expect(brakeCoefficient(60 * MPH)).toBeCloseTo(0.105, 3);
  });
  it("stops where direct integration says", () => {
    const [v0, clamp] = [60 * MPH, 0.5];
    let [v, x, t] = [v0, 0, 0];
    const dt = 1e-3;
    while (v > 0) {
      const mid = v - (brakeCoefficient(v) * clamp * 9.80665 * dt) / 2;
      x += mid * dt;
      v -= brakeCoefficient(mid) * clamp * 9.80665 * dt;
      t += dt;
    }
    const stop = brakeStop(v0, clamp, true);
    expect(stop.time).toBeCloseTo(t, 1);
    expect(stop.distance).toBeCloseTo(x, 0);
    expect(stop.distance / brakeStop(v0, clamp, false).distance).toBeCloseTo(2.41, 2);
    expect(brakingAt(0, v0, clamp, true).v).toBeCloseTo(v0, 9);
    expect(brakingAt(0, v0, clamp, true).x).toBeCloseTo(0, 6);
    expect(brakingAt(stop.time, v0, clamp, true)).toEqual({ v: 0, x: stop.distance });
  });
});

describe("a block sliding to rest", () => {
  it("turns all its kinetic energy into heat, over a distance without the mass", () => {
    const stop = slideStop(5, 0.3);
    expect(stop.distance).toBeCloseTo(4.25, 2);
    for (const mass of [1, 20]) {
      const end = slidingAt(stop.time, 5, mass, 0.3);
      expect(end.x).toBeCloseTo(stop.distance, 9);
      expect(end.heat).toBeCloseTo((mass * 25) / 2, 9);
      const mid = slidingAt(stop.time / 3, 5, mass, 0.3);
      expect(mid.kinetic + mid.heat).toBeCloseTo((mass * 25) / 2, 9);
    }
  });
});
