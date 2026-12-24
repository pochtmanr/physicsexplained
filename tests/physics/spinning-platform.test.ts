import { describe, expect, it } from "vitest";
import { centrifugalAccel2D, coriolisAccel2D, type Vec2 } from "@/lib/physics/rotating-frame";
import {
  releasedOutside,
  releasedReachesRim,
  releasedRiding,
  releasedRidingVelocity,
  spinForWeight,
  stationInside,
  stationInsideVelocity,
  stationThrow,
} from "@/lib/physics/spinning-platform";

/** Steps Newton's law on the turning axes, with only the two fictitious forces. */
function integrate(spin: number, r: Vec2, v: Vec2, time: number) {
  const n = 20000;
  const dt = time / n;
  const accel = (p: Vec2, w: Vec2) => {
    const c = coriolisAccel2D({ omegaZ: spin }, w);
    const f = centrifugalAccel2D({ omegaZ: spin }, p);
    return { x: c.x + f.x, y: c.y + f.y };
  };
  for (let i = 0; i < n; i++) {
    const a = accel(r, v);
    const vm = { x: v.x + (a.x * dt) / 2, y: v.y + (a.y * dt) / 2 };
    const am = accel({ x: r.x + (v.x * dt) / 2, y: r.y + (v.y * dt) / 2 }, vm);
    r = { x: r.x + vm.x * dt, y: r.y + vm.y * dt };
    v = { x: v.x + am.x * dt, y: v.y + am.y * dt };
  }
  return { r, v };
}

describe("a ball let go on a carousel", () => {
  it("obeys Newton's law with the centrifugal and Coriolis terms, from rest", () => {
    for (const spin of [0.9, -1.3]) {
      const got = integrate(spin, { x: 0.9, y: 0 }, { x: 0, y: 0 }, 1.4);
      const r = releasedRiding(spin, 0.9, 1.4);
      const v = releasedRidingVelocity(spin, 0.9, 1.4);
      expect(got.r.x).toBeCloseTo(r.x, 5);
      expect(got.r.y).toBeCloseTo(r.y, 5);
      expect(got.v.x).toBeCloseTo(v.x, 5);
      expect(got.v.y).toBeCloseTo(v.y, 5);
    }
  });

  it("starts at rest on the carousel and first moves straight outwards", () => {
    const v = releasedRidingVelocity(0.9, 0.9, 0);
    expect(Math.hypot(v.x, v.y)).toBeCloseTo(0, 12);
    const p = releasedRiding(0.9, 0.9, 0.05);
    expect(p.x).toBeGreaterThan(0.9);
    expect(Math.abs(p.y)).toBeLessThan((p.x - 0.9) / 10);
  });

  it("falls behind the spin and reaches the rim along the same path at any rate", () => {
    const t1 = releasedReachesRim(0.9, 0.9, 1.5);
    expect(t1).toBeCloseTo(1.2 / 0.81, 9);
    const a = releasedRiding(0.9, 0.9, t1);
    const b = releasedRiding(1.8, 0.9, releasedReachesRim(1.8, 0.9, 1.5));
    expect(Math.hypot(a.x, a.y)).toBeCloseTo(1.5, 9);
    expect(a.x).toBeCloseTo(b.x, 9);
    expect(a.y).toBeCloseTo(b.y, 9);
    expect(a.y).toBeLessThan(0);
    const out = releasedOutside(0.9, 0.9, t1);
    expect(Math.hypot(out.x, out.y)).toBeCloseTo(1.5, 9);
  });
});

describe("a throw in a spinning station", () => {
  it("spins 100 m once in 20.06 s for Earth weight", () => {
    expect((2 * Math.PI) / spinForWeight(100)).toBeCloseTo(20.064, 3);
  });

  it("lands on the floor where the straight line from outside meets it", () => {
    for (const [radius, speed] of [[5, 5], [20, 2], [100, 5], [250, 8]] as const) {
      const shot = stationThrow(radius, speed);
      const end = stationInside(radius, speed, shot.flightTime);
      expect(Math.hypot(end.x, end.y)).toBeCloseTo(radius, 8);
      expect(radius * Math.atan2(end.x, -end.y)).toBeCloseTo(shot.miss, 8);
      const top = stationInside(radius, speed, shot.flightTime / 2);
      expect(radius - Math.hypot(top.x, top.y)).toBeCloseTo(shot.height, 8);
      const got = integrate(shot.spin, { x: 0, y: -radius }, { x: 0, y: speed }, shot.flightTime);
      expect(got.r.x).toBeCloseTo(end.x, 4);
      expect(got.r.y).toBeCloseTo(end.y, 4);
      const v = stationInsideVelocity(radius, speed, shot.flightTime);
      expect(got.v.x).toBeCloseTo(v.x, 4);
      expect(got.v.y).toBeCloseTo(v.y, 4);
    }
  });

  it("comes close to a throw on the Earth as the station grows", () => {
    const big = stationThrow(1e6, 5);
    expect(big.flightTime).toBeCloseTo(10 / 9.80665, 4);
    expect(big.height).toBeCloseTo(25 / (2 * 9.80665), 4);
    expect(big.miss).toBeLessThan(0.01);
    expect(stationThrow(100, 5).miss).toBeCloseTo(0.53, 2);
  });
});
