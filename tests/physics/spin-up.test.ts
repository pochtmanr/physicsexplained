import { describe, expect, it } from "vitest";
import { alphaFromPeriodChange, flywheelState, rimAcceleration, timeToTurn } from "@/lib/physics/spin-up";

describe("flywheel", () => {
  it("speeds up evenly, and the angle grows as the square of the time", () => {
    const one = flywheelState(1, 4, 2, 3, "coast");
    const two = flywheelState(2, 4, 2, 3, "coast");
    expect(one).toEqual({ alpha: 2, omega: 2, theta: 1 });
    expect(two).toEqual({ alpha: 2, omega: 4, theta: 4 });
  });
  it("coasts at the speed it reached", () => {
    const end = flywheelState(6, 4, 2, 3, "coast");
    expect(end).toEqual({ alpha: 0, omega: 6, theta: 27 });
  });
  it("is stopped by an equal braking torque in an equal time", () => {
    const mid = flywheelState(4.5, 4, 2, 3, "brake");
    expect(mid.alpha).toBe(-2);
    expect(mid.omega).toBeCloseTo(3, 12);
    const end = flywheelState(6, 4, 2, 3, "brake");
    expect(end).toEqual({ alpha: 0, omega: 0, theta: 18 });
  });
  it("ω and θ do not jump when the motor stops", () => {
    for (const after of ["coast", "brake"] as const) {
      const before = flywheelState(3 - 1e-9, 5, 3, 3, after);
      const later = flywheelState(3 + 1e-9, 5, 3, 3, after);
      expect(later.omega).toBeCloseTo(before.omega, 6);
      expect(later.theta).toBeCloseTo(before.theta, 6);
    }
  });
  it("ω is the slope of θ and α is the slope of ω", () => {
    const h = 1e-5;
    for (const t of [1.3, 4.2, 5.1]) {
      const a = flywheelState(t - h, 5, 3, 3, "brake");
      const b = flywheelState(t + h, 5, 3, 3, "brake");
      const now = flywheelState(t, 5, 3, 3, "brake");
      expect((b.theta - a.theta) / (2 * h)).toBeCloseTo(now.omega, 5);
      expect((b.omega - a.omega) / (2 * h)).toBeCloseTo(now.alpha, 5);
    }
  });
});

describe("a point on the rim", () => {
  it("has equal parts after half a radian, for any α and r", () => {
    for (const [alpha, r] of [
      [1, 0.5],
      [3, 0.2],
    ]) {
      const a = rimAcceleration(0.5, alpha, r);
      expect(a.centripetal).toBeCloseTo(a.tangential, 12);
      expect(a.lean).toBeCloseTo(Math.PI / 4, 12);
    }
  });
  it("matches α·r and ω²·r at the time the wheel gets there", () => {
    const alpha = 2;
    const t = timeToTurn(1.2, alpha);
    const { omega, theta } = flywheelState(t, alpha, 1, 100, "coast");
    expect(theta).toBeCloseTo(1.2, 12);
    const a = rimAcceleration(1.2, alpha, 0.5);
    expect(a.tangential).toBeCloseTo(1, 12);
    expect(a.centripetal).toBeCloseTo(omega * omega * 0.5, 12);
  });
});

describe("values in the dictionary table", () => {
  const century = 100 * 365.25 * 86_400;
  it("the Earth and the Crab pulsar slow down", () => {
    expect(alphaFromPeriodChange(86_400, 0.0018 / century) * 1e22).toBeCloseTo(-4.8, 1);
    expect(2 * Math.PI * -3.7e-10 * 1e9).toBeCloseTo(-2.3, 1);
  });
  it("everyday examples", () => {
    expect((100 / 3 / 60) * 2 * Math.PI / 0.7).toBeCloseTo(5.0, 1);
    expect(100 / 3.6 / 8 / 0.32).toBeCloseTo(10.9, 1);
    expect((3 * 9.81) / 2).toBeCloseTo(14.7, 1);
  });
});
