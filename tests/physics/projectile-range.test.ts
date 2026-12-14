import { describe, expect, it } from "vitest";
import { fallHeight, fallSpeed, fallTime } from "@/lib/physics/level-throw";
import { G_EARTH, position, range } from "@/lib/physics/projectile";
import { bestAngle, flightPath, landingAngle, partnerAngle, throwRange } from "@/lib/physics/projectile-range";

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const free = (speed: number, height = 0) => ({ speed, height, terminal: null });

describe("throws without air", () => {
  it("match v² sin 2θ / g on level ground, farthest at 45°", () => {
    for (const a of [10, 30, 45, 70]) {
      expect(throwRange(rad(a), free(20))).toBeCloseTo(range(20, rad(a)), 9);
    }
    expect(deg(bestAngle(free(20)))).toBeCloseTo(45, 9);
    expect(deg(partnerAngle(rad(30), free(20))!)).toBeCloseTo(60, 3);
    expect(deg(partnerAngle(rad(80), free(20))!)).toBeCloseTo(10, 3);
    expect(partnerAngle(rad(45), free(20))).toBeNull();
  });

  it("give the 42° of a shot put from 2.1 m at 13 m/s (Linthorne 2006)", () => {
    expect(deg(bestAngle(free(13, 2.1)))).toBeCloseTo(42, 0);
    // Olympic averages of 1972: 13.7 m/s, 2.15 m, 38°, throws of about 21 m
    expect(throwRange(rad(38), free(13.7, 2.15))).toBeCloseTo(21.0, 1);
  });

  it("are best along the bisector of the vertical and the line to the landing", () => {
    const thrown = free(12, 6);
    const best = bestAngle(thrown);
    const down = Math.atan2(thrown.height, throwRange(best, thrown));
    expect(deg(best)).toBeCloseTo(45 - deg(down) / 2, 6);
    for (const d of [-1, 1]) {
      expect(throwRange(best + rad(d), thrown)).toBeLessThan(throwRange(best, thrown));
    }
  });

  it("have no low partner when a level throw already goes farther", () => {
    expect(partnerAngle(rad(85), free(10, 10))).toBeNull();
  });

  it("start at the launch height and end on the ground", () => {
    const path = flightPath(rad(40), free(15, 3));
    expect(path[0]).toEqual({ x: 0, y: 3 });
    expect(path.at(-1)!.y).toBe(0);
    expect(path.at(-1)!.x).toBeCloseTo(throwRange(rad(40), free(15, 3)), 9);
  });
});

describe("throws through air", () => {
  it("approach the vacuum result for a very heavy ball", () => {
    const heavy = { speed: 20, height: 2, terminal: 1e5 };
    expect(throwRange(rad(40), heavy)).toBeCloseTo(throwRange(rad(40), free(20, 2)), 2);
  });

  it("fall short, and come down steeper than they went up", () => {
    const ball = { speed: 35, height: 0, terminal: 40 };
    const path = flightPath(rad(45), ball);
    expect(path.at(-1)!.x).toBeLessThan(range(35, rad(45)));
    expect(deg(landingAngle(rad(45), ball))).toBeGreaterThan(50);
    expect(deg(landingAngle(rad(45), free(35)))).toBeCloseTo(45, 9);
    const top = path.reduce((m, p) => (p.y > m.y ? p : m));
    expect(top.x).toBeGreaterThan(path.at(-1)!.x / 2);
  });

  it("are best below 45°, and more so the faster the throw", () => {
    const best = [10, 20, 40].map((speed) => deg(bestAngle({ speed, height: 0, terminal: 40 })));
    expect(best[0]).toBeLessThan(45);
    expect(best[1]).toBeLessThan(best[0]);
    expect(best[2]).toBeLessThan(best[1]);
  });

  it("match the exact fall of a dropped ball", () => {
    // y = (v_t²/g) ln cosh(g t / v_t): time to fall 10 m at v_t = 9 m/s
    const vt = 9;
    const t = (vt / G_EARTH) * Math.acosh(Math.exp((10 * G_EARTH) / (vt * vt)));
    const path = flightPath(0, { speed: 0, height: 10, terminal: vt });
    expect((path.length - 2) * 0.01).toBeLessThanOrEqual(t);
    expect((path.length - 1) * 0.01).toBeGreaterThanOrEqual(t);
  });

  it("have two angles for one range here too", () => {
    const ball = { speed: 30, height: 0, terminal: 9 };
    const other = partnerAngle(rad(20), ball)!;
    expect(throwRange(other, ball)).toBeCloseTo(throwRange(rad(20), ball), 3);
    expect(deg(other)).toBeLessThan(70);
  });
});

describe("dropped and thrown level", () => {
  it("lands after √(2h/g), whatever the throw", () => {
    expect(fallTime(4.903325)).toBeCloseTo(1, 9);
    expect(fallHeight(fallTime(5), 5)).toBeCloseTo(0, 9);
    expect(fallSpeed(1)).toBeCloseTo(9.80665, 9);
    for (const speed of [0, 3, 12]) {
      expect(5 + position(0.6, speed, 0).y).toBeCloseTo(fallHeight(0.6, 5), 9);
    }
  });
});
