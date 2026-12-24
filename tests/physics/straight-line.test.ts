import { describe, expect, it } from "vitest";
import { fallTime, FEATHER_TAU, tauAtAir } from "@/lib/physics/free-fall-drag";
import {
  averageVelocity,
  oddNumbers,
  positionAt,
  rampAcceleration,
  rampTime,
  timeFromRest,
  velocityArea,
  velocityAt,
} from "@/lib/physics/straight-line";

const rad = (deg: number) => (deg * Math.PI) / 180;

describe("constant acceleration", () => {
  it("matches a hand calculation, and v² = v₀² + 2ad", () => {
    // 5 m/s, 2 m/s², 12 s: 29 m/s and 204 m.
    expect(velocityAt(5, 2, 12)).toBe(29);
    expect(positionAt(0, 5, 2, 12)).toBe(204);
    expect(29 ** 2).toBeCloseTo(5 ** 2 + 2 * 2 * 204, 9);
  });

  it("turns round where the velocity crosses zero", () => {
    expect(velocityAt(2, -1, 2)).toBe(0);
    expect(positionAt(0, 2, -1, 2)).toBe(2);
    expect(positionAt(0, 2, -1, 4)).toBe(0);
  });

  it("gives a secant slope that is the slope of x(t) and tends to v", () => {
    const [v0, a, t] = [0.3, 1, 1.4];
    const slope = (positionAt(0, v0, a, t + 1) - positionAt(0, v0, a, t)) / 1;
    expect(averageVelocity(v0, a, t, 1)).toBeCloseTo(slope, 12);
    // The gap to the tangent is a·Δt/2.
    expect(averageVelocity(v0, a, t, 0.01) - velocityAt(v0, a, t)).toBeCloseTo(0.005, 12);
    expect(averageVelocity(v0, a, 1, 1)).toBeCloseTo(1.8, 12);
  });
});

describe("the area under v(t)", () => {
  it("adds up to the distance, and equals the mean-speed rectangle", () => {
    const area = velocityArea(2, 1.5, 4);
    expect(area).toEqual({ rectangle: 8, triangle: 12, total: 20, meanSpeed: 5 });
    expect(area.total).toBe(positionAt(0, 2, 1.5, 4));
    expect(area.meanSpeed * 4).toBe(area.total);
  });

  it("splits into odd numbers in equal times from rest", () => {
    const first = positionAt(0, 0, 3, 1);
    const steps = [1, 2, 3, 4, 5].map((n) => positionAt(0, 0, 3, n) - positionAt(0, 0, 3, n - 1));
    expect(steps.map((s) => s / first)).toEqual(oddNumbers(5));
    expect(oddNumbers(5).reduce((s, n) => s + n, 0)).toBe(25);
  });
});

describe("Galileo's ramp", () => {
  it("gives the rolling ball 5/7 of the sliding acceleration at any angle", () => {
    for (const deg of [5, 10, 45]) {
      expect(rampAcceleration("ball", rad(deg)) / rampAcceleration("block", rad(deg))).toBeCloseTo(5 / 7, 12);
    }
    expect(rampAcceleration("block", rad(10))).toBeCloseTo(1.703, 3);
    expect(rampTime("ball", rad(10))).toBeCloseTo(3.39, 2);
    expect(rampTime("ball", rad(5))).toBeCloseTo(4.79, 2);
    expect(rampTime("ball", rad(45))).toBeCloseTo(1.68, 2);
  });

  it("halves the time when the acceleration is four times larger", () => {
    // sin 44° ≈ 4 sin 10°
    expect(rampTime("ball", rad(10)) / rampTime("ball", rad(44))).toBeCloseTo(2, 2);
  });
});

describe("numbers quoted in the article and guides", () => {
  it("falls", () => {
    expect(timeFromRest(20, 9.81)).toBeCloseTo(2.02, 2); // a 20 m tower
    expect(timeFromRest(1.6, 1.62)).toBeCloseTo(1.41, 2); // Apollo 15, on the Moon
    expect(timeFromRest(1.6, 9.81)).toBeCloseTo(0.57, 2); // the same drop on Earth, no air
    expect(timeFromRest(2.2, 9.81)).toBeCloseTo(0.67, 2);
    // Galileo's board raised one or two cubits in twelve.
    expect(timeFromRest(7, (5 / 7) * 9.81 / 12)).toBeCloseTo(4.9, 1);
    expect(timeFromRest(7, (5 / 7) * 9.81 / 6)).toBeCloseTo(3.5, 1);
  });

  it("the feather takes about twice as long as the hammer at 75 % air", () => {
    const vacuum = timeFromRest(2.2, 9.80665);
    expect(fallTime(2.2, tauAtAir(FEATHER_TAU, 0.75)) / vacuum).toBeCloseTo(2, 1);
  });
});
