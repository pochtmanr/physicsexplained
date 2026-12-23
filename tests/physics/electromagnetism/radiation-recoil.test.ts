import { describe, expect, it } from "vitest";
import {
  PUSH_SOLUTIONS,
  chargeRingDown,
  pushAcceleration,
  pushForce,
  radiativeLifetime,
} from "@/lib/physics/electromagnetism/radiation-recoil";
import { radiationReactionTimescale } from "@/lib/physics/electromagnetism/radiation-reaction";

const W = 2 * Math.PI;

describe("a charge ringing down on a spring", () => {
  it("starts at rest at full stretch and obeys its equation of motion", () => {
    const tau = 0.05 / W;
    const start = chargeRingDown(0, W, tau);
    expect(start.x).toBe(1);
    expect(start.v).toBeCloseTo(0, 12);
    expect(start.energy).toBe(1);
    const h = 1e-4;
    for (const t of [0.3, 1.1, 4.7]) {
      const x = (at: number) => chargeRingDown(at, W, tau).x;
      const now = chargeRingDown(t, W, tau);
      expect((x(t + h) - x(t - h)) / (2 * h)).toBeCloseTo(now.v, 4);
      const a = (x(t + h) - 2 * x(t) + x(t - h)) / (h * h);
      expect(a).toBeCloseTo(-W * W * now.x + now.recoil, 3);
    }
  });

  it("keeps its energy without recoil and loses 1 − 1/e of it in a lifetime", () => {
    expect(chargeRingDown(7.3, W, 0).energy).toBeCloseTo(1, 10);
    const tau = 0.02 / W;
    const life = radiativeLifetime(W, tau);
    expect(chargeRingDown(life, W, tau).energy).toBeCloseTo(Math.exp(-1), 1);
  });

  it("gives 15.6 ns for an electron at the frequency of sodium light", () => {
    const tau = radiationReactionTimescale(1.602176634e-19, 9.1093837e-31);
    expect(tau).toBeCloseTo(6.27e-24, 26);
    const omega = (2 * Math.PI * 299792458) / 589e-9;
    expect(radiativeLifetime(omega, tau) * 1e9).toBeCloseTo(15.6, 1);
  });
});

describe("a push and three answers", () => {
  const push = { rise: 2, fall: 8 };

  it("has a push with even edges", () => {
    expect(pushForce(-1, push)).toBe(0);
    expect(pushForce(1, push)).toBeCloseTo(0.5, 12);
    expect(pushForce(5, push)).toBeCloseTo(1, 12);
    expect(pushForce(9, push)).toBeCloseTo(0.5, 12);
    expect(pushForce(20, push)).toBeCloseTo(0, 12);
  });

  it("solves a = F + da/dt for both exact answers", () => {
    const h = 1e-5;
    for (const s of ["fromRest", "noRunaway"] as const) {
      for (const t of [-1, 1, 3, 9, 11]) {
        const a = (at: number) => pushAcceleration(at, push, s);
        const slope = (a(t + h) - a(t - h)) / (2 * h);
        const scale = Math.max(1, Math.abs(a(t)));
        expect((a(t) - pushForce(t, push) - slope) / scale).toBeCloseTo(0, 5);
      }
    }
  });

  it("runs away backwards from rest, starts early without runaway, and does neither when reduced", () => {
    expect(pushAcceleration(-0.5, push, "fromRest")).toBe(0);
    expect(pushAcceleration(5, push, "fromRest")).toBeLessThan(-10);
    expect(pushAcceleration(-0.5, push, "noRunaway")).toBeGreaterThan(0.2);
    expect(pushAcceleration(12, push, "noRunaway")).toBeCloseTo(0, 12);
    expect(pushAcceleration(-0.5, push, "reduced")).toBe(0);
    expect(pushAcceleration(1, push, "reduced")).toBeCloseTo(1, 12);
  });

  it("agrees with Newton while the push is steady, and more closely for slow edges", () => {
    for (const s of PUSH_SOLUTIONS.slice(1)) expect(pushAcceleration(2.5, push, s)).toBeCloseTo(1, 1);
    const gap = (rise: number) => {
      const p = { rise, fall: 8 };
      return Math.abs(pushAcceleration(rise / 2, p, "noRunaway") - pushAcceleration(rise / 2, p, "reduced"));
    };
    expect(gap(6)).toBeLessThan(gap(1) / 5);
  });
});
