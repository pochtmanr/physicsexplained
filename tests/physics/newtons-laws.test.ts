import { describe, expect, it } from "vitest";
import { g_SI } from "@/lib/physics/constants";
import { slideAcceleration } from "@/lib/physics/friction";
import { coastWithFriction } from "@/lib/physics/newton";
import {
  advanceUniform,
  blockOnRope,
  blockOnSlope,
  coastDistance,
  forceSize,
  netForce,
  personInLift,
  pushedApart,
  speedAfterDistance,
} from "@/lib/physics/newtons-laws";

const rad = (deg: number) => (deg * Math.PI) / 180;

describe("free bodies", () => {
  it("block on a slope: 10 kg, 30°, μ = 0.2 by hand", () => {
    const body = blockOnSlope(10, rad(30), 0.2);
    expect(forceSize(body, "weight")).toBeCloseTo(98.0665, 6);
    expect(forceSize(body, "normal")).toBeCloseTo(84.928, 3);
    expect(forceSize(body, "friction")).toBeCloseTo(16.986, 3);
    expect(body.net.x).toBeCloseTo(32.048, 3);
    expect(body.net.y).toBeCloseTo(0, 9);
    expect(body.acceleration.x).toBeCloseTo(slideAcceleration(rad(30), 0.2), 9);
  });

  it("slope limits: flat, frictionless, and too gentle to keep speed", () => {
    expect(blockOnSlope(10, 0, 0).net.x).toBeCloseTo(0, 9);
    expect(blockOnSlope(3, rad(90), 0.5).acceleration.x).toBeCloseTo(g_SI, 9);
    expect(blockOnSlope(10, rad(10), 0.3).net.x).toBeLessThan(0);
    // Constant speed when tan θ = μ.
    expect(blockOnSlope(10, Math.atan(0.3), 0.3).net.x).toBeCloseTo(0, 9);
  });

  it("the acceleration down a slope does not depend on the mass", () => {
    expect(blockOnSlope(1, rad(25), 0.2).acceleration.x).toBeCloseTo(blockOnSlope(80, rad(25), 0.2).acceleration.x, 9);
  });

  it("person in a lift: 70 kg, +2.5 m/s² gives 861.5 N; free fall gives none", () => {
    expect(forceSize(personInLift(70, 2.5), "normal")).toBeCloseTo(861.4655, 3);
    expect(personInLift(70, 2.5).acceleration.y).toBeCloseTo(2.5, 9);
    expect(forceSize(personInLift(70, 0), "normal")).toBeCloseTo(70 * g_SI, 9);
    expect(forceSize(personInLift(70, -g_SI), "normal")).toBeCloseTo(0, 9);
    // A floor cannot pull: below free fall the person is left behind.
    expect(forceSize(personInLift(70, -15), "normal")).toBe(0);
  });

  it("block on a rope: 10 kg, 50 N at 30°, μ = 0.2 by hand", () => {
    const body = blockOnRope(10, 50, rad(30), 0.2);
    expect(forceSize(body, "normal")).toBeCloseTo(73.0665, 4);
    expect(forceSize(body, "friction")).toBeCloseTo(14.6133, 4);
    expect(body.net.x).toBeCloseTo(28.688, 3);
    expect(body.net.y).toBeCloseTo(0, 9);
    expect(body.acceleration.x).toBeCloseTo(2.8688, 4);
  });

  it("a rope that carries the whole weight lifts the block", () => {
    const body = blockOnRope(10, 200, rad(60), 0.2);
    expect(forceSize(body, "normal")).toBe(0);
    expect(forceSize(body, "friction")).toBe(0);
    expect(body.net.y).toBeGreaterThan(0);
  });

  it("the net force is the sum of the forces listed, and a = F/m", () => {
    for (const body of [blockOnSlope(7, 0.6, 0.35), personInLift(50, -3), blockOnRope(12, 60, 0.4, 0.5)]) {
      expect(body.net).toEqual(netForce(body.forces));
      expect(body.acceleration.x * body.mass).toBeCloseTo(body.net.x, 9);
      expect(body.acceleration.y * body.mass).toBeCloseTo(body.net.y, 9);
    }
  });
});

describe("coasting, pushing and gliding", () => {
  it("stopping distance agrees with the stepped motion and halves when μ doubles", () => {
    expect(coastDistance(3.2, 0.1)).toBeCloseTo(5.221, 3);
    expect(coastDistance(3.2, 0.2)).toBeCloseTo(2.6105, 3);
    expect(coastWithFriction(100, 3.2, 0.1).x).toBeCloseTo(coastDistance(3.2, 0.1), 9);
    expect(coastDistance(3.2, 0)).toBe(Infinity);
  });

  it("steps of any size give the same uniformly accelerated motion", () => {
    let s = { x: 0, v: 0 };
    for (let i = 0; i < 100; i++) s = advanceUniform(s, 2, 0.01);
    expect(s.x).toBeCloseTo(1, 9);
    expect(s.v).toBeCloseTo(2, 9);
    expect(speedAfterDistance(0, 2, 1)).toBeCloseTo(2, 9);
  });

  it("two bodies pushed apart: continuous at the end of the push, centre of mass at rest", () => {
    const push = 0.35;
    expect(pushedApart(push - 1e-9, 1, push).x).toBeCloseTo(pushedApart(push, 1, push).x, 6);
    for (const t of [0.1, 0.35, 2]) {
      const a = pushedApart(t, -1, push);
      const b = pushedApart(t, 0.25, push);
      expect(60 * a.x + 240 * b.x).toBeCloseTo(0, 9);
      expect(60 * a.v + 240 * b.v).toBeCloseTo(0, 9);
    }
  });
});
