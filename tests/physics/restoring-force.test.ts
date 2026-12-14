import { describe, expect, it } from "vitest";
import {
  pendulumArcForce,
  pendulumStiffness,
  pullsBack,
  springForce,
  springPeriod,
  springState,
} from "@/lib/physics/restoring-force";

describe("restoring force", () => {
  it("points back to the middle from either side, and is zero there", () => {
    for (const x of [-2, -0.5, 0.01, 1, 2]) {
      expect(pullsBack(x, springForce(x, 9.8))).toBe(1);
      // The pendulum pulls back all the way up to the top, π metres for L = 1 m.
      expect(pullsBack(x, pendulumArcForce(x, 1, 1))).toBe(1);
      // Balanced upside down, the same weight pushes away.
      expect(pullsBack(x, -pendulumArcForce(x, 1, 1))).toBe(-1);
      expect(pullsBack(x, 0)).toBe(0);
    }
    expect(Object.is(springForce(0, 5), 0)).toBe(true);
    expect(Object.is(pendulumArcForce(0, 1, 1), 0)).toBe(true);
  });

  it("gives known values", () => {
    expect(springForce(0.3, 20)).toBeCloseTo(-6, 12);
    // 80 kg sinks a car 1.20 cm: 6.53 × 10⁴ N/m (OpenStax College Physics).
    expect(springForce(-0.012, 6.533e4)).toBeCloseTo(784, 0);
    // sin 30° = ½: half the weight.
    expect(pendulumArcForce(Math.PI / 6, 1, 1)).toBeCloseTo(-9.80665 / 2, 2);
    expect(pendulumArcForce(1, 1, 1)).toBeCloseTo(-8.25, 2);
    expect(pendulumArcForce(2, 1, 1)).toBeCloseTo(-8.92, 2);
  });

  it("pendulum follows a spring of stiffness mg/L close in, and falls below it", () => {
    const k = pendulumStiffness(1, 1);
    const ratio = (s: number) => pendulumArcForce(s, 1, 1) / springForce(s, k);
    expect(ratio(0.01)).toBeCloseTo(1, 4);
    expect(ratio(0.5)).toBeCloseTo(0.959, 3);
    expect(ratio(1)).toBeCloseTo(0.841, 3);
    expect(ratio(2)).toBeLessThan(0.46);
    // Largest with the rod level.
    const at = (s: number) => Math.abs(pendulumArcForce(s, 1, 1));
    expect(at(Math.PI / 2)).toBeGreaterThan(at(1.5));
    expect(at(Math.PI / 2)).toBeGreaterThan(at(1.65));
  });

  it("moves a released block by Newton's second law", () => {
    const s = { release: 0.3, k: 20, mass: 2 };
    expect(springPeriod(s)).toBeCloseTo(1.987, 3);
    const dt = 1e-4;
    for (const t of [0.1, 0.7, 1.3, 2.9]) {
      const a = (springState(t + dt, s).v - springState(t - dt, s).v) / (2 * dt);
      const v = (springState(t + dt, s).x - springState(t - dt, s).x) / (2 * dt);
      expect(s.mass * a).toBeCloseTo(springState(t, s).force, 4);
      expect(v).toBeCloseTo(springState(t, s).v, 6);
    }
    // At the middle: no force, full speed.
    const mid = springState(springPeriod(s) / 4, s);
    expect(mid.force).toBeCloseTo(0, 10);
    expect(mid.v).toBeCloseTo(-0.949, 3);
    expect(springState(springPeriod(s) / 2, s).x).toBeCloseTo(-0.3, 10);
  });

  it("points against the motion on the way out and along it on the way in", () => {
    const s = { release: 0.3, k: 20, mass: 2 };
    const T = springPeriod(s);
    const product = (t: number) => {
      const { v, force } = springState(t, s);
      return v * force;
    };
    expect(product(T / 8)).toBeGreaterThan(0); // towards the middle
    expect(product((3 * T) / 8)).toBeLessThan(0); // out the other side
  });
});
