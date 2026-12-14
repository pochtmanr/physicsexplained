import { describe, expect, it } from "vitest";
import {
  ESCAPE_BODIES,
  circularSpeed,
  coastingSpeed,
  escapeSpeed,
  leftoverSpeed,
  turningDistance,
  verticalLaunch,
} from "@/lib/physics/escape-velocity";

const { earth, moon, mars, jupiter, ceres } = ESCAPE_BODIES;
const fromSurface = (b: { gm: number; radius: number }) => escapeSpeed(b.gm, b.radius);

/** The same launch by small steps of the law of gravity. */
function integrate(gm: number, radius: number, v0: number, time: number) {
  let r = radius;
  let v = v0;
  const steps = 40000;
  const dt = time / steps;
  for (let i = 0; i < steps; i++) {
    v -= ((gm / (r * r)) * dt) / 2;
    r += v * dt;
    v -= ((gm / (r * r)) * dt) / 2;
  }
  return { height: r - radius, speed: v };
}

describe("escape speed", () => {
  it("matches the published values", () => {
    expect(fromSurface(earth)).toBeCloseTo(11.19, 2);
    expect(fromSurface(moon)).toBeCloseTo(2.38, 2);
    expect(fromSurface(mars)).toBeCloseTo(5.03, 2);
    expect(fromSurface(jupiter)).toBeCloseTo(60.2, 1);
    expect(fromSurface(ceres)).toBeCloseTo(0.516, 3);
  });

  it("is √2 times the speed of a circular orbit, at any distance", () => {
    for (const r of [6371, 42164, 384400]) {
      expect(escapeSpeed(earth.gm, r) / circularSpeed(earth.gm, r)).toBeCloseTo(Math.SQRT2, 12);
    }
    expect(escapeSpeed(earth.gm, 384400)).toBeCloseTo(1.44, 2);
  });

  it("gives 42.1 km/s from the Sun at the Earth, and 16.7 km/s from the ground", () => {
    const sun = 1.32712e11;
    const au = 1.495979e8;
    expect(escapeSpeed(sun, au)).toBeCloseTo(42.12, 2);
    const beyondEarth = escapeSpeed(sun, au) - circularSpeed(sun, au);
    expect(beyondEarth).toBeCloseTo(12.34, 2);
    expect(Math.hypot(beyondEarth, fromSurface(earth))).toBeCloseTo(16.65, 2);
  });
});

describe("after the launch", () => {
  it("leaves 4.3 km/s of 12 km/s, and 0 of exactly the escape speed", () => {
    expect(leftoverSpeed(earth.gm, earth.radius, 12)).toBeCloseTo(4.34, 2);
    expect(leftoverSpeed(earth.gm, earth.radius, fromSurface(earth))).toBe(0);
    expect(leftoverSpeed(earth.gm, earth.radius, 11)).toBeUndefined();
  });

  it("turns back where the speed has run out", () => {
    const top = turningDistance(earth.gm, earth.radius, 10);
    expect(coastingSpeed(earth.gm, earth.radius, 10, top)).toBeCloseTo(0, 6);
    expect(turningDistance(earth.gm, earth.radius, 12)).toBe(Infinity);
    // A jump at 3.13 m/s from Deimos, against half a metre on the Earth
    const deimos = { gm: 0.0000962, radius: 6.2 };
    expect(turningDistance(deimos.gm, deimos.radius, 0.00313) - deimos.radius).toBeCloseTo(2.86, 2);
  });
});

describe("verticalLaunch", () => {
  it("agrees with step-by-step integration below, at and above escape speed", () => {
    for (const [body, ratio, hours] of [
      [earth, 0.9, 2],
      [earth, 0.9, 5],
      [earth, 1, 12],
      [earth, 1.2, 12],
      [moon, 0.95, 15],
      [jupiter, 1.05, 20],
    ] as const) {
      const time = hours * 3600;
      const exact = verticalLaunch(body, ratio, time);
      const steps = integrate(body.gm, body.radius, ratio * fromSurface(body), time);
      expect(Math.abs(exact.height / steps.height - 1)).toBeLessThan(1e-4);
      expect(exact.speed).toBeCloseTo(steps.speed, 3);
    }
  });

  it("starts on the ground at the launch speed and comes back at the same speed", () => {
    for (const ratio of [0.7, 1, 1.3]) {
      const s = verticalLaunch(earth, ratio, 0);
      expect(s.height).toBeCloseTo(0, 6);
      expect(s.speed).toBeCloseTo(ratio * fromSurface(earth), 6);
    }
    expect(verticalLaunch(earth, 0.8, 5 * 3600)).toEqual({ height: 0, speed: 0, landed: true });
  });

  it("peaks at the turning height", () => {
    const heights = Array.from({ length: 2000 }, (_, i) => verticalLaunch(earth, 0.9, i * 12).height);
    const top = turningDistance(earth.gm, earth.radius, 0.9 * fromSurface(earth)) - earth.radius;
    expect(Math.max(...heights) / top).toBeCloseTo(1, 5);
    expect(top / earth.radius).toBeCloseTo(0.81 / 0.19, 6);
  });
});
