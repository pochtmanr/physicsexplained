import { describe, expect, it } from "vitest";
import {
  cycloidalArcLength,
  cycloidalBob,
  cycloidalCheekPoint,
  exactLargeAnglePeriod,
  exactPendulumState,
  largeAngleSolve,
  pendulumEnergy,
  pendulumTension,
  restoringForce,
  smallAnglePeriod,
} from "@/lib/physics/pendulum";

const rad = (deg: number) => (deg * Math.PI) / 180;
const L = 1.2;

describe("exact pendulum", () => {
  it.each([
    [10, 1.00191],
    [25, 1.01203],
    [40, 1.03134],
  ])("period at %i° is %f times the small-angle period", (deg, ratio) => {
    expect(exactLargeAnglePeriod(rad(deg), L) / smallAnglePeriod(L)).toBeCloseTo(ratio, 5);
  });

  it.each([5, 40, 90, 170])("closed form agrees with the integrated equation at %i°", (deg) => {
    for (const s of largeAngleSolve({ theta0: rad(deg), L, tEnd: 6, nSamples: 60 })) {
      const e = exactPendulumState({ t: s.t, theta0: rad(deg), L });
      expect(e.theta).toBeCloseTo(s.theta, 4);
      expect(e.thetaDot).toBeCloseTo(s.thetaDot, 4);
    }
  });

  it("starts from rest at theta0, on either side, and repeats after one period", () => {
    for (const theta0 of [rad(60), rad(-60)]) {
      const T = exactLargeAnglePeriod(theta0, L);
      for (const t of [0, T, 50 * T]) {
        const e = exactPendulumState({ t, theta0, L });
        expect(e.theta).toBeCloseTo(theta0, 8);
        expect(e.thetaDot).toBeCloseTo(0, 6);
      }
    }
    expect(exactPendulumState({ t: 1, theta0: 0, L })).toEqual({ theta: 0, thetaDot: 0 });
  });

  it("conserves energy", () => {
    const at = (t: number) =>
      pendulumEnergy({ ...exactPendulumState({ t, theta0: rad(80), L }), m: 2, L }).total;
    for (let t = 0; t < 5; t += 0.13) expect(at(t)).toBeCloseTo(at(0), 8);
  });

  it("gives the known forces at rest and at the bottom", () => {
    expect(restoringForce(rad(30), 1, 10)).toBeCloseTo(-5, 10);
    expect(pendulumTension({ theta: rad(60), thetaDot: 0, m: 1, L, g: 10 })).toBeCloseTo(5, 10);
    // Released from 90°, the string pulls with three times the weight at the bottom.
    const T = exactLargeAnglePeriod(rad(90), L, 10);
    const bottom = exactPendulumState({ t: T / 4, theta0: rad(90), L, g: 10 });
    expect(pendulumTension({ ...bottom, m: 1, L, g: 10 })).toBeCloseTo(30, 6);
  });
});

describe("cycloidal pendulum", () => {
  it("string length is always L: cheek arc plus free part", () => {
    for (const s of [-1.1, -0.5, 0.2, 0.9]) {
      const bob = cycloidalBob(s, L);
      const leave = cycloidalCheekPoint(bob.slope, L);
      let wrapped = 0;
      let prev = cycloidalCheekPoint(0, L);
      for (let i = 1; i <= 2000; i++) {
        const p = cycloidalCheekPoint((bob.slope * i) / 2000, L);
        wrapped += Math.hypot(p.x - prev.x, p.y - prev.y);
        prev = p;
      }
      expect(wrapped + Math.hypot(bob.x - leave.x, bob.y - leave.y)).toBeCloseTo(L, 5);
    }
  });

  it("moves as energy conservation requires, so its period is the same at any amplitude", () => {
    const g = 9.8;
    for (const s0 of [0.1, 0.6, 1.15]) {
      const h = (s: number) => L - cycloidalBob(s, L).y;
      for (const t of [0.2, 0.5, 0.9]) {
        const d = 1e-5;
        const v =
          (cycloidalArcLength(s0, t + d, L, g) - cycloidalArcLength(s0, t - d, L, g)) / (2 * d);
        expect(0.5 * v * v).toBeCloseTo(g * (h(s0) - h(cycloidalArcLength(s0, t, L, g))), 6);
      }
      expect(cycloidalArcLength(s0, smallAnglePeriod(L, g), L, g)).toBeCloseTo(s0, 10);
    }
  });
});
