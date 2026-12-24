import { describe, expect, it } from "vitest";
import {
  FIRST_SLOPE, FORCE_LAWS, NORMAL_CASES, SLIP_PUSH,
  ballOnTrack, buffered, climbDistance, climbTime, contactTime, footSpeed, footTime,
  massFromPeriod, peakForce, seatPeriod, stepOscillator, CONTACT_START,
} from "@/lib/physics/dictionary-forces";

const rad = (d: number) => (d * Math.PI) / 180;

describe("four laws of force", () => {
  it("falls as the square of the distance for gravity", () => {
    const { force } = FORCE_LAWS.gravity;
    expect(force(1)).toBeCloseTo(9.82, 2);
    expect(force(2) / force(1)).toBeCloseTo(1 / 4, 10);
  });
  it("grows with the stretch of a spring and the square of a speed", () => {
    expect(FORCE_LAWS.spring.force(0.2)).toBeCloseTo(8, 10);
    const { force } = FORCE_LAWS.drag;
    expect(force(40)).toBeCloseTo(1.45, 2); // about the ball's weight, 1.42 N, at its terminal speed
    expect(force(40) / force(20)).toBeCloseTo(4, 10);
  });
  it("matches the push until the block slips", () => {
    expect(SLIP_PUSH).toBeCloseTo(9.81, 2);
    expect(FORCE_LAWS.friction.force(6)).toBe(6);
    expect(FORCE_LAWS.friction.force(15)).toBeCloseTo(5.88, 2);
  });
  it("stays inside its axis", () => {
    for (const law of Object.values(FORCE_LAWS))
      for (let i = 0; i <= 100; i++)
        expect(law.force(law.min + ((law.max - law.min) * i) / 100)).toBeLessThanOrEqual(law.forceMax);
  });
});

describe("inertial balance", () => {
  it("gives the period by hand and back", () => {
    expect(seatPeriod(70)).toBeCloseTo(1.885, 3); // 2π√0.09
    expect(massFromPeriod(seatPeriod(83.5))).toBeCloseTo(83.5, 10);
  });
  it("returns to its start after one period, whatever the step", () => {
    const omega = (2 * Math.PI) / seatPeriod(70);
    let s = { x: 0.1, v: 0 };
    for (let i = 0; i < 97; i++) s = stepOscillator(s, omega, seatPeriod(70) / 97);
    expect(s.x).toBeCloseTo(0.1, 10);
    expect(s.v).toBeCloseTo(0, 10);
  });
});

describe("two slopes", () => {
  it("has the speed of a rolling ball at the foot", () => {
    expect(footSpeed()).toBeCloseTo(Math.sqrt((10 * 9.80665) / 7), 10);
    expect(footTime()).toBeCloseTo(1.069, 3);
    expect(ballOnTrack(0, 0)).toMatchObject({ speed: 0, along: 0 });
    expect(ballOnTrack(0, 0).height).toBeCloseTo(1, 10);
    expect(ballOnTrack(0, 0).x).toBeCloseTo(-1 / Math.tan(FIRST_SLOPE), 10);
  });
  it("climbs to its starting height on every slope", () => {
    for (const deg of [10, 20, 30, 60]) {
      const end = ballOnTrack(footTime() + climbTime(rad(deg)), rad(deg));
      expect(end.height).toBeCloseTo(1, 8);
      expect(end.speed).toBeCloseTo(0, 8);
      expect(end.along).toBeCloseTo(climbDistance(rad(deg)), 8);
    }
    expect(climbDistance(rad(10))).toBeCloseTo(5.76, 2);
  });
  it("never slows on the level", () => {
    expect(ballOnTrack(1000, 0).speed).toBe(footSpeed());
    expect(climbTime(0)).toBe(Infinity);
  });
});

describe("collision through a buffer", () => {
  it("keeps momentum and obeys the second and third laws at every moment", () => {
    for (const [mB, k] of [[0.5, 40], [1, 100], [4, 200]]) {
      const dt = 1e-6;
      for (let t = 0; t < 2; t += 0.0137) {
        const s = buffered(t, mB, k);
        expect(s.vA + mB * s.vB).toBeCloseTo(1, 10);
        expect(s.forceOnA + s.forceOnB).toBe(0);
        const edge = [CONTACT_START, CONTACT_START + contactTime(mB, k)].some((e) => Math.abs(t - e) < 1e-3);
        if (!edge) expect((buffered(t + dt, mB, k).vA - buffered(t - dt, mB, k).vA) / (2 * dt)).toBeCloseTo(s.forceOnA, 4);
      }
    }
  });
  it("leaves with the speeds of an elastic collision, and position runs on smoothly", () => {
    const end = buffered(2, 1, 100);
    expect(end.vA).toBeCloseTo(0, 10);
    expect(end.vB).toBeCloseTo(1, 10);
    const over = CONTACT_START + contactTime(4, 40);
    expect(buffered(over - 1e-9, 4, 40).xA).toBeCloseTo(buffered(over + 1e-9, 4, 40).xA, 6);
    expect(buffered(CONTACT_START + contactTime(1, 100) / 2, 1, 100).forceOnB).toBeCloseTo(peakForce(1, 100), 10);
    expect(peakForce(1, 100)).toBeCloseTo(7.07, 2);
    expect(contactTime(1, 100)).toBeCloseTo(0.222, 3);
  });
});

describe("normal force", () => {
  it("equals the weight only in special cases", () => {
    expect(NORMAL_CASES.slope.normal(0)).toBeCloseTo(98.07, 2);
    expect(NORMAL_CASES.slope.normal(60)).toBeCloseTo(49.03, 2);
    expect(NORMAL_CASES.slope.normal(90)).toBeCloseTo(0, 10);
    expect(NORMAL_CASES.lift.normal(2.5)).toBeCloseTo(861.5, 1);
    expect(NORMAL_CASES.hand.normal(40)).toBeCloseTo(138.07, 2);
  });
  it("never pulls", () => {
    expect(NORMAL_CASES.lift.normal(-12)).toBe(0);
    expect(NORMAL_CASES.hand.normal(-120)).toBe(0);
  });
});
