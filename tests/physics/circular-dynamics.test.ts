import { describe, expect, it } from "vitest";
import { EARTH_RADIUS_M, GM_EARTH_SI, g_SI } from "@/lib/physics/constants";
import { angularFromPeriod, centripetalAccel, linearFromAngular } from "@/lib/physics/circular-motion";
import {
  MOON_DISTANCE_M,
  MOON_PERIOD_S,
  bankDesignSpeed,
  bankSpeedRange,
  bankedCurve,
  cannonShot,
  circularAccel,
  loopTopSpeed,
  shotAngle,
  shotPoint,
  shotVelocity,
  velocityTurn,
} from "@/lib/physics/circular-dynamics";

const rad = (d: number) => (d * Math.PI) / 180;

describe("velocity triangle", () => {
  it("tends to v²/r as the angle shrinks, and is a chord at a finite one", () => {
    expect(velocityTurn(1.5, 1, 1e-4).meanAccel).toBeCloseTo(centripetalAccel(1.5, 1), 6);
    const sixty = velocityTurn(1.5, 1, rad(60));
    expect(sixty.change).toBeCloseTo(1.5, 9); // equilateral triangle
    expect(sixty.meanAccel).toBeCloseTo(2.25 * (3 / Math.PI), 9);
  });
  it("adds a changing speed at right angles", () => {
    expect(circularAccel(20, 50, 6).total).toBeCloseTo(10, 9);
  });
});

describe("banked bend", () => {
  it("adds up to a horizontal net force m v²/r for every bank and speed", () => {
    for (const bank of [0, 0.1, 0.2618, 0.7]) {
      for (const v of [0, 10, 33]) {
        const f = bankedCurve(1000, v, 120, bank);
        const inward = f.normal * Math.sin(bank) + f.friction * Math.cos(bank);
        const up = f.normal * Math.cos(bank) - f.friction * Math.sin(bank) - f.weight;
        expect(inward).toBeCloseTo((1000 * v * v) / 120, 6);
        expect(up).toBeCloseTo(0, 6);
      }
    }
  });
  it("matches the challenge problem: 15°, 120 m, 1000 kg", () => {
    const v = bankDesignSpeed(120, 0.2618);
    expect(v).toBeCloseTo(17.76, 2);
    const f = bankedCurve(1000, v, 120, 0.2618);
    expect(f.friction).toBeCloseTo(0, 6);
    expect(f.normal).toBeCloseTo(10153, 0);
  });
  it("gives the flat bend and the frictionless bank as limits", () => {
    expect(bankSpeedRange(120, 0, 0.7).max).toBeCloseTo(Math.sqrt(0.7 * g_SI * 120), 9);
    const ice = bankSpeedRange(120, 0.2618, 0);
    expect(ice.min).toBeCloseTo(ice.max, 9);
    const { min, max } = bankSpeedRange(120, rad(40), 0.4);
    expect(bankedCurve(1000, min, 120, rad(40)).grip).toBeCloseTo(0.4, 9);
    expect(bankedCurve(1000, max, 120, rad(40)).grip).toBeCloseTo(0.4, 9);
    expect(bankSpeedRange(120, rad(60), 0.7).max).toBe(Infinity);
  });
  it("loop: 10 m needs 9.9 m/s at the top", () => expect(loopTopSpeed(10)).toBeCloseTo(9.9, 2));
});

describe("Newton's cannon", () => {
  const H = 250e3;
  const r0 = EARTH_RADIUS_M + H;
  const vc = Math.sqrt(GM_EARTH_SI / r0);
  it("lands, circles, swings out and escapes at the right speeds", () => {
    expect(cannonShot(7000, H).kind).toBe("lands");
    expect(cannonShot(vc, H).kind).toBe("circle");
    expect(cannonShot(8500, H).kind).toBe("ellipse");
    expect(cannonShot(vc * Math.SQRT2 * 1.0001, H).kind).toBe("escapes");
  });
  it("agrees with the flat-ground parabola for a slow shot", () => {
    const shot = cannonShot(100, 1000);
    const g = GM_EARTH_SI / EARTH_RADIUS_M ** 2;
    expect(shot.time).toBeCloseTo(Math.sqrt(2000 / g), 1);
    expect(shot.range! / (100 * Math.sqrt(2000 / g))).toBeCloseTo(1, 2);
  });
  it("agrees with a step-by-step integration of the inverse-square law", () => {
    for (const v0 of [6000, 7000, 8500]) {
      const shot = cannonShot(v0, H);
      const T = Math.min(shot.time * 0.8, 3000);
      let [x, y, vx, vy] = [0, r0, v0, 0];
      const n = 30000;
      const dt = T / n;
      const acc = (px: number, py: number) => {
        const k = -GM_EARTH_SI / Math.hypot(px, py) ** 3;
        return [k * px, k * py];
      };
      for (let i = 0; i < n; i++) {
        let [ax, ay] = acc(x, y);
        vx += (ax * dt) / 2; vy += (ay * dt) / 2;
        x += vx * dt; y += vy * dt;
        [ax, ay] = acc(x, y);
        vx += (ax * dt) / 2; vy += (ay * dt) / 2;
      }
      const phi = shotAngle(shot, T);
      const p = shotPoint(shot, phi);
      const w = shotVelocity(shot, phi);
      expect(Math.hypot(p.x - x, p.y - y)).toBeLessThan(50);
      expect(Math.hypot(w.x - vx, w.y - vy)).toBeLessThan(0.1);
    }
  });
  it("ends each run where it should", () => {
    const down = cannonShot(7000, H);
    expect(shotPoint(down, shotAngle(down, down.time)).r).toBeCloseTo(EARTH_RADIUS_M, 0);
    const round = cannonShot(8500, H);
    expect(shotAngle(round, round.time)).toBeCloseTo(2 * Math.PI, 6);
    expect(shotAngle(round, round.time / 2)).toBeCloseTo(Math.PI, 6);
  });
});

describe("the falling Moon", () => {
  it("moves at 1.02 km/s and accelerates at 1/3600 of g, near enough", () => {
    const omega = angularFromPeriod(MOON_PERIOD_S);
    const v = linearFromAngular(omega, MOON_DISTANCE_M);
    const a = centripetalAccel(v, MOON_DISTANCE_M);
    expect(v).toBeCloseTo(1023, 0);
    expect(a).toBeCloseTo(0.002723, 6);
    expect(MOON_DISTANCE_M / EARTH_RADIUS_M).toBeCloseTo(60.3, 1);
    expect(9.81 / (MOON_DISTANCE_M / EARTH_RADIUS_M) ** 2).toBeCloseTo(0.002695, 6);
    expect((a * 60 * 60) / 2).toBeCloseTo(4.9, 1); // metres fallen in a minute
  });
});
