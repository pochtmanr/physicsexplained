import { describe, expect, it } from "vitest";
import {
  PLANCK_H,
  springActionChange,
  springPathKind,
  springPosition,
  throwAction,
  throwHeight,
  throwLagrangian,
  throwRealAction,
  type Bends,
} from "@/lib/physics/action-paths";
import { freeFallActionExact } from "@/lib/physics/least-action";

const ball = { m: 0.1, T: 1 };
const spring = { m: 1, period: 2, amplitude: 0.1 };

/** Simpson's rule. */
function integrate(f: (t: number) => number, T: number, n = 2000) {
  let sum = f(0) + f(T);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * f((i * T) / n);
  return (sum * T) / (3 * n);
}

describe("a thrown ball", () => {
  it("starts and ends in the hand on every trial path", () => {
    for (const n of [1, 2] as Bends[]) {
      expect(throwHeight(ball, 0, 0.7, n)).toBeCloseTo(0, 12);
      expect(throwHeight(ball, 1, 0.7, n)).toBeCloseTo(0, 12);
    }
  });

  it("has the closed-form action of its integral", () => {
    for (const n of [1, 2] as Bends[]) {
      for (const eps of [-1, -0.3, 0, 0.5]) {
        const numeric = integrate((t) => throwLagrangian(ball, t, eps, n), ball.T);
        expect(throwAction(ball, eps, n)).toBeCloseTo(numeric, 9);
      }
    }
    expect(throwRealAction(ball)).toBeCloseTo(freeFallActionExact(0, 0, 1, 0.1), 12);
    expect(throwRealAction(ball)).toBeCloseTo(-0.4, 2);
  });

  it("has its least action on the real path", () => {
    for (const n of [1, 2] as Bends[]) {
      for (const eps of [-0.5, -0.01, 0.01, 0.5]) {
        expect(throwAction(ball, eps, n)).toBeGreaterThan(throwRealAction(ball));
      }
    }
  });

  it("is about 6 × 10³² Planck constants", () => {
    expect(Math.abs(throwRealAction(ball)) / PLANCK_H / 1e32).toBeCloseTo(6.05, 1);
  });
});

describe("a mass on a spring", () => {
  const w = (2 * Math.PI) / spring.period;
  const action = (T: number, eps: number, n: Bends) =>
    integrate((t) => {
      const h = 1e-5;
      const v = (springPosition(spring, T, t + h, eps, n) - springPosition(spring, T, t - h, eps, n)) / (2 * h);
      const x = springPosition(spring, T, t, eps, n);
      return 0.5 * spring.m * (v * v - w * w * x * x);
    }, T);

  it("has the closed-form change of action", () => {
    for (const T of [0.5, 1, 1.6]) {
      for (const n of [1, 2] as Bends[]) {
        expect(springActionChange(spring, T, 0.08, n)).toBeCloseTo(action(T, 0.08, n) - action(T, 0, n), 7);
      }
    }
  });

  it("stops being least after half a period, and is never greatest", () => {
    expect(springActionChange(spring, 0.8, 0.1, 1)).toBeGreaterThan(0);
    expect(springActionChange(spring, 1, 0.1, 1)).toBeCloseTo(0, 12);
    expect(springActionChange(spring, 1.4, 0.1, 1)).toBeLessThan(0);
    expect(springActionChange(spring, 1.4, 0.1, 2)).toBeGreaterThan(0);
    expect([0.8, 1, 1.4].map((T) => springPathKind(spring, T))).toEqual(["least", "level", "saddle"]);
  });
});
