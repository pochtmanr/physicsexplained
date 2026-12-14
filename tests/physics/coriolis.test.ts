import { describe, expect, it } from "vitest";
import {
  coriolisParameter,
  freeLevelPath,
  horizontalCoriolis,
  inertiaCircleHours,
  turntablePosition,
  turntableThrow,
  turntableVelocity,
} from "@/lib/physics/coriolis";
import {
  centrifugalAccel2D,
  coriolisAccel2D,
  foucaultRotationPeriodHours,
} from "@/lib/physics/rotating-frame";

describe("ball on a turntable", () => {
  it("obeys Newton's law with the Coriolis and centrifugal terms, factor 2 included", () => {
    for (const spin of [1.2, -0.7]) {
      // Integrate the rotating-frame equation of motion with small midpoint steps.
      let r = { x: 0, y: 0 };
      let v = { x: 0, y: 1.5 };
      const accel = (p: typeof r, w: typeof v) => {
        const c = coriolisAccel2D({ omegaZ: spin }, w);
        const f = centrifugalAccel2D({ omegaZ: spin }, p);
        return { x: c.x + f.x, y: c.y + f.y };
      };
      const dt = 1e-4;
      for (let i = 0; i < 10000; i++) {
        const a = accel(r, v);
        const vm = { x: v.x + (a.x * dt) / 2, y: v.y + (a.y * dt) / 2 };
        const am = accel({ x: r.x + (v.x * dt) / 2, y: r.y + (v.y * dt) / 2 }, vm);
        r = { x: r.x + vm.x * dt, y: r.y + vm.y * dt };
        v = { x: v.x + am.x * dt, y: v.y + am.y * dt };
      }
      const exact = turntablePosition(spin, 1.5, 1);
      const speed = turntableVelocity(spin, 1.5, 1);
      expect(r.x).toBeCloseTo(exact.x, 5);
      expect(r.y).toBeCloseTo(exact.y, 5);
      expect(v.x).toBeCloseTo(speed.x, 5);
      expect(v.y).toBeCloseTo(speed.y, 5);
    }
  });

  it("bends right when the table turns counter-clockwise, left when clockwise", () => {
    expect(turntablePosition(1, 1, 0.5).x).toBeGreaterThan(0);
    expect(turntablePosition(-1, 1, 0.5).x).toBeLessThan(0);
    expect(turntablePosition(0, 1, 0.5).x).toBe(0);
  });

  it("misses along the rim by half of 2Ωv times the time squared", () => {
    const shot = turntableThrow(Math.PI / 3, 1.5, 1.5);
    expect(shot.flightTime).toBeCloseTo(1, 10);
    expect((shot.turned * 180) / Math.PI).toBeCloseTo(60, 10);
    expect(shot.coriolis).toBeCloseTo(Math.PI, 10);
    expect(shot.miss).toBeCloseTo(0.5 * shot.coriolis * shot.flightTime ** 2, 10);
  });
});

describe("on the Earth", () => {
  it("gives the standard Coriolis parameter", () => {
    expect(coriolisParameter(45)).toBeCloseTo(1.031e-4, 7);
    expect(coriolisParameter(90)).toBeCloseTo(1.458e-4, 7);
  });

  it("is zero at the equator and changes sign between the hemispheres", () => {
    expect(horizontalCoriolis(0, 50)).toBe(0);
    expect(horizontalCoriolis(30, 50)).toBeGreaterThan(0);
    expect(horizontalCoriolis(-30, 50)).toBeCloseTo(-horizontalCoriolis(30, 50), 12);
  });

  it("bends a free path into a circle to the right in the north", () => {
    const north = freeLevelPath(45, 10, 3600);
    expect(north.x).toBeGreaterThan(0);
    expect(freeLevelPath(-45, 10, 3600).x).toBeCloseTo(-north.x, 6);
    expect(freeLevelPath(0, 10, 3600)).toEqual({ x: 0, y: 36000 });
    // Half a circle later it is one diameter to the right: 2v/f.
    const half = freeLevelPath(45, 10, (inertiaCircleHours(45) / 2) * 3600);
    expect(half.x).toBeCloseTo(20 / coriolisParameter(45), 0);
    expect(half.y).toBeCloseTo(0, 3);
  });

  it("takes half as long round as a Foucault pendulum", () => {
    expect(inertiaCircleHours(90)).toBeCloseTo(11.97, 2);
    expect(inertiaCircleHours(45)).toBeCloseTo(16.92, 2);
    expect(inertiaCircleHours(48.85)).toBeCloseTo(foucaultRotationPeriodHours(48.85) / 2, 8);
    expect(inertiaCircleHours(0)).toBe(Infinity);
  });

  it("matches the sideways drifts in the article's table", () => {
    const drift = (v: number, t: number) => freeLevelPath(45, v, t).x;
    expect(drift(0.1, 60) * 1000).toBeCloseTo(18.6, 1); // water in a bath, mm
    expect(drift(30, 1) * 1000).toBeCloseTo(1.5, 1); // football, mm
    expect(drift(800, 1.25) * 1000).toBeCloseTo(64, 0); // bullet, mm
    expect(drift(30, 60)).toBeCloseTo(5.6, 1); // car, m
    expect(drift(250, 600) / 1000).toBeCloseTo(4.6, 1); // airliner, km
    expect(drift(10, 3600) / 1000).toBeCloseTo(6.6, 1); // wind, km
  });
});
