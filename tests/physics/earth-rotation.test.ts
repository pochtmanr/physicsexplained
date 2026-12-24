import { describe, expect, it } from "vitest";
import {
  EQUATOR_ATTRACTION,
  EQUATOR_CENTRIFUGAL,
  POLE_ATTRACTION,
  fullTurnHours,
  latitudeForFullTurn,
  levelSpin,
  swingPlaneTurn,
  toDegreesPerHour,
  verticalSpin,
} from "@/lib/physics/earth-rotation";
import { EARTH_OMEGA } from "@/lib/physics/rotating-frame";

describe("the Earth's rotation at a latitude", () => {
  it("splits into a vertical and a level part", () => {
    for (const lat of [-60, 0, 30, 90]) {
      expect(Math.hypot(verticalSpin(lat), levelSpin(lat))).toBeCloseTo(EARTH_OMEGA, 12);
    }
    expect(verticalSpin(0)).toBe(0);
    expect(toDegreesPerHour(verticalSpin(90))).toBeCloseTo(15.041, 3);
    expect(verticalSpin(-30)).toBeCloseTo(-EARTH_OMEGA / 2, 12);
  });

  it("gives the measured gravity at the equator and the pole", () => {
    expect(EQUATOR_CENTRIFUGAL).toBeCloseTo(0.0339, 4);
    expect(EQUATOR_ATTRACTION - EQUATOR_CENTRIFUGAL).toBeCloseTo(9.780, 3);
    expect(POLE_ATTRACTION).toBeCloseTo(9.832, 3);
    expect(POLE_ATTRACTION - EQUATOR_ATTRACTION).toBeCloseTo(0.018, 3);
  });
});

describe("Foucault's pendulum", () => {
  it("turns once in 31.8 h in Paris, a sidereal day at the pole and never at the equator", () => {
    expect(fullTurnHours(48.85)).toBeCloseTo(31.786, 3);
    expect(fullTurnHours(90)).toBeCloseTo(23.934, 3);
    expect(fullTurnHours(0)).toBe(Infinity);
    expect(swingPlaneTurn(48.85, 1)).toBeCloseTo(11.33, 2);
    expect(swingPlaneTurn(-30, 24)).toBeCloseTo(-180.5, 1);
    expect(latitudeForFullTurn(fullTurnHours(37))).toBeCloseTo(37, 9);
  });

  it("agrees with the equations of motion of a pendulum on turning ground", () => {
    // x east, y north. Small swings, exaggerated spin: 1 swing a second, one turn a minute.
    const swing = 2 * Math.PI;
    const spin = (2 * Math.PI) / 60;
    let [x, y, vx, vy] = [0, 1, 0, 0];
    const dt = 1e-4;
    const accel = (px: number, py: number, wx: number, wy: number) => [
      -swing * swing * px + 2 * spin * wy,
      -swing * swing * py - 2 * spin * wx,
    ];
    for (let i = 0; i < 100000; i++) {
      const [ax, ay] = accel(x, y, vx, vy);
      const [mx, my] = [vx + (ax! * dt) / 2, vy + (ay! * dt) / 2];
      const [bx, by] = accel(x + (vx * dt) / 2, y + (vy * dt) / 2, mx, my);
      x += mx * dt;
      y += my * dt;
      vx += bx! * dt;
      vy += by! * dt;
    }
    // After 10 s, at the end of a swing, the plane has turned 60° clockwise.
    const clockwise = (Math.atan2(x, y) * 180) / Math.PI;
    expect(clockwise).toBeCloseTo(60, 0);
  });
});
