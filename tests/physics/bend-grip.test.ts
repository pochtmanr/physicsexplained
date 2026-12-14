import { describe, expect, it } from "vitest";
import {
  ROAD_GRIP,
  bendPoint,
  centripetalForce,
  gripLimit,
  maxBendSpeed,
  releasedOrbit,
  tightestRadius,
} from "@/lib/physics/bend-grip";

const kmh = (v: number) => v / 3.6;

describe("force on a bend", () => {
  it("matches the worked example of OpenStax College Physics 6.4", () => {
    expect(centripetalForce(900, 25, 500)).toBeCloseTo(1125, 9);
    expect(1125 / gripLimit(900, 1)).toBeCloseTo(0.13, 2);
  });

  it("agrees with gravity for the Earth and the Sun", () => {
    const needed = centripetalForce(5.9722e24, 29780, 1.49598e11);
    const gravity = (1.32712e20 * 5.9722e24) / 1.49598e11 ** 2;
    expect(needed / gravity).toBeCloseTo(1, 2);
    expect(needed / 1e22).toBeCloseTo(3.5, 1);
  });

  it("grows with the square of the speed and falls with the radius", () => {
    expect(centripetalForce(1200, 20, 50) / centripetalForce(1200, 10, 50)).toBeCloseTo(4, 12);
    expect(centripetalForce(1200, 20, 100) / centripetalForce(1200, 20, 50)).toBeCloseTo(0.5, 12);
  });

  it("meets the grip exactly at the top speed and the tightest radius, for any mass", () => {
    for (const mu of Object.values(ROAD_GRIP)) {
      for (const m of [800, 2400]) {
        expect(centripetalForce(m, maxBendSpeed(70, mu), 70)).toBeCloseTo(gripLimit(m, mu), 6);
        expect(centripetalForce(m, 22, tightestRadius(22, mu))).toBeCloseTo(gripLimit(m, mu), 6);
      }
    }
  });

  it("gives the numbers quoted in the guide and the article", () => {
    expect(Math.round(centripetalForce(1200, kmh(50), 50))).toBe(4630);
    expect(Math.round(centripetalForce(1200, kmh(60), 50))).toBe(6667);
    expect(Math.round(centripetalForce(1200, kmh(30), 50))).toBe(1667);
    expect(Math.round(gripLimit(1200, ROAD_GRIP.dry))).toBe(8240);
    expect(Math.round(gripLimit(1200, ROAD_GRIP.wet))).toBe(4709);
    expect(Math.floor(3.6 * maxBendSpeed(50, ROAD_GRIP.dry))).toBe(66);
    expect(Math.floor(3.6 * maxBendSpeed(50, ROAD_GRIP.wet))).toBe(50);
    expect(Math.floor(3.6 * maxBendSpeed(100, ROAD_GRIP.dry))).toBe(94);
    expect(centripetalForce(0.5, 4, 1)).toBe(8);
    // A bank of 6% on a bend of 500 m; a bucket on a circle of 1 m.
    expect(3.6 * maxBendSpeed(500, 0.06)).toBeCloseTo(61.8, 1);
    expect(maxBendSpeed(1, 1)).toBeCloseTo(3.13, 2);
  });

  it("gives the accelerations in the article's table", () => {
    const a = (v: number, r: number) => centripetalForce(1, v, r);
    const turning = (period: number, r: number) => a((2 * Math.PI * r) / period, r);
    expect(a(1022, 3.844e8)).toBeCloseTo(0.0027, 4);
    expect(a(29780, 1.49598e11)).toBeCloseTo(0.0059, 4);
    expect(turning(23.9345 * 3600, 6378137)).toBeCloseTo(0.034, 3);
    expect(a(kmh(50), 50)).toBeCloseTo(3.9, 1);
    expect(turning(92.9 * 60, 6.796e6)).toBeCloseTo(8.6, 1);
    expect(turning(60 / 15000, 0.084) / 9.80665).toBeCloseTo(21130, -2);
    expect(turning(60 / 15000, 0.084) / 1e5).toBeCloseTo(2.1, 1);
    expect(a(299792458, 2804) / 1e13).toBeCloseTo(3.2, 1);
  });
});

describe("paths", () => {
  it("keeps the car on its circle, with the force towards the centre", () => {
    const p = bendPoint(50, 30);
    expect(Math.hypot(p.x + 50, p.y)).toBeCloseTo(50, 9);
    expect(p.x + 50 * p.inward.x).toBeCloseTo(-50, 9);
    expect(p.y + 50 * p.inward.y).toBeCloseTo(0, 9);
  });

  it("goes round, then leaves along the tangent at the same speed", () => {
    const at = (t: number, rel: number | null) => releasedOrbit(t, 4, 0.3, rel);
    expect(Math.hypot(at(3, null).x, at(3, null).y)).toBeCloseTo(1, 12);
    expect(at(4, null).x).toBeCloseTo(at(0, null).x, 12);
    const p = at(2, 1);
    const from = at(1, 1);
    const gone = { x: p.x - from.x, y: p.y - from.y };
    expect(gone.x * from.x + gone.y * from.y).toBeCloseTo(0, 12);
    expect(Math.hypot(gone.x, gone.y)).toBeCloseTo((2 * Math.PI) / 4, 12);
    // No jump and no kick at the moment of release.
    const step = 1e-5;
    expect(at(1 + step, 1).x - at(1 - step, 1).x).toBeCloseTo(2 * step * from.way.x * (Math.PI / 2), 9);
  });
});
