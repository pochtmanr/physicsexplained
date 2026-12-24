import { describe, expect, it } from "vitest";
import {
  doublingFactor,
  flatThrowRange,
  lateRelease,
  parabolaHeight,
  pulseAt,
  rangeAtSpeed,
  roundExcess,
  roundThrow,
  roundThrowPath,
  sumDirection,
  sumLength,
  toDirectrix,
  toFocus,
} from "@/lib/physics/dictionary-throws";
import { EARTH_RADIUS_M, GM_EARTH_SI } from "@/lib/physics/constants";
import { DRAG_BALLS } from "@/lib/physics/projectile-drag";
import { aimedShot } from "@/lib/physics/monkey-hunter";

const deg = Math.PI / 180;

describe("length of a sum", () => {
  it("runs from a + b to |a − b| and is 5 for 3 and 4 at a right angle", () => {
    expect(sumLength(3, 4, 0)).toBeCloseTo(7, 12);
    expect(sumLength(3, 4, 90 * deg)).toBeCloseTo(5, 12);
    expect(sumLength(3, 4, 180 * deg)).toBeCloseTo(1, 12);
    expect(sumLength(3, 3, 120 * deg)).toBeCloseTo(3, 12);
    expect(sumLength(3, 3, 180 * deg)).toBeCloseTo(0, 6);
  });
  it("points halfway between equal vectors", () => {
    expect(sumDirection(2, 2, 80 * deg)).toBeCloseTo(40 * deg, 12);
    expect(sumDirection(3, 3, 180 * deg)).toBe(0);
  });
});

describe("parabola", () => {
  it("is as far from the focus as from the directrix", () => {
    for (const x of [-60, -7, 0, 12, 45]) expect(toFocus(x, 20)).toBeCloseTo(toDirectrix(x, 20), 10);
  });
  it("sends every pulse to the focus after the same path, top + f", () => {
    for (const x of [-50, 10, 60]) {
      const end = pulseAt(x, 20, 100, 120);
      expect(end.x).toBeCloseTo(0, 9);
      expect(end.y).toBeCloseTo(20, 9);
      const before = pulseAt(x, 20, 100, 119);
      expect(Math.hypot(before.x, before.y - 20)).toBeCloseTo(1, 9);
    }
    expect(pulseAt(40, 20, 100, 80)).toEqual({ x: 40, y: parabolaHeight(40, 20) });
  });
});

describe("a throw above a round Earth", () => {
  const at45 = 45 * deg;
  it("is a parabola for a hand throw: 0.13 mm longer in 41 m", () => {
    const flat = flatThrowRange(20, at45);
    expect(flat).toBeCloseTo(40.73, 2);
    expect(roundExcess(20, at45) * flat).toBeCloseTo(0.00013, 5);
    // The near end of the ellipse has the focal length of the parabola, v²cos²θ/2g.
    expect(roundThrow(20, at45).perigee).toBeCloseTo(flat / 4, 3);
  });
  it("matches the ballistic formula for fast shots", () => {
    expect(roundExcess(1000, at45)).toBeCloseTo(0.008, 3);
    expect(roundThrow(3000, at45).range / 1000).toBeCloseTo(985.5, 0);
    expect(roundExcess(6000, at45)).toBeCloseTo(0.334, 2);
  });
  it("starts and lands on the surface and conserves energy at the top", () => {
    const shot = roundThrow(5000, at45);
    const path = roundThrowPath(5000, at45);
    const radius = (p: { x: number; y: number }) => Math.hypot(p.x, p.y + EARTH_RADIUS_M);
    expect(radius(path[0])).toBeCloseTo(EARTH_RADIUS_M, 0);
    expect(radius(path[80])).toBeCloseTo(EARTH_RADIUS_M, 0);
    expect(radius(path[40]) - EARTH_RADIUS_M).toBeCloseTo(shot.height, 0);
    expect(roundThrow(20, at45).height).toBeCloseTo(flatThrowRange(20, at45) / 4, 3);
    const top = EARTH_RADIUS_M + shot.height;
    const vTop = (5000 * Math.cos(at45) * EARTH_RADIUS_M) / top;
    const energy = (v: number, r: number) => (v * v) / 2 - GM_EARTH_SI / r;
    expect(energy(vTop, top) / energy(5000, EARTH_RADIUS_M)).toBeCloseTo(1, 9);
    const whole = roundThrowPath(5000, at45, 80, true);
    expect(radius(whole[0])).toBeCloseTo(top, 0);
    expect(radius(whole[40])).toBeCloseTo(shot.perigee, 0);
  });
  it("closes into a circular orbit when level at the orbital speed", () => {
    const v = Math.sqrt(GM_EARTH_SI / EARTH_RADIUS_M);
    expect(roundThrow(v, 1e-6).e).toBeLessThan(1e-5);
  });
});

describe("range and speed", () => {
  it("is four times as long at twice the speed, but not in air", () => {
    expect(doublingFactor(10, 45 * deg, null)).toBeCloseTo(4, 12);
    const ball = doublingFactor(20, 45 * deg, DRAG_BALLS.baseball.terminal);
    expect(ball).toBeGreaterThan(2);
    expect(ball).toBeLessThan(3.2);
    expect(rangeAtSpeed(0, 1, null)).toBe(0);
    expect(rangeAtSpeed(20, 45 * deg, null)).toBeCloseTo(40.79, 2);
  });
});

describe("monkey that lets go late", () => {
  it("is hit when it lets go at the shot, at any speed and gravity", () => {
    for (const g of [0, 1.62, 9.80665]) {
      for (const v of [11, 16, 28]) expect(lateRelease(v, 9, 5, 0, g).miss).toBeCloseTo(0, 12);
    }
    expect(lateRelease(16, 9, 5, 0).dartHeight).toBeCloseTo(aimedShot(16, 9, 5).meetY, 12);
  });
  it("is missed by g·(Tτ − τ²/2) when it lets go late", () => {
    const late = lateRelease(16, 9, 5, 0.2);
    expect(late.miss).toBeCloseTo(9.80665 * (late.tCross * 0.2 - 0.02), 12);
    expect(late.miss).toBeCloseTo(1.066, 2);
    expect(lateRelease(16, 9, 5, 0.2, 0).miss).toBeCloseTo(0, 12);
  });
});
