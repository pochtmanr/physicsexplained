import { describe, expect, it } from "vitest";
import { anglesThrough, heightAt, safetyParabola } from "@/lib/physics/projectile-envelope";
import { peakHeight, range, trajectory } from "@/lib/physics/projectile";

describe("path without time", () => {
  it("gives the heights that x(t) and y(t) give", () => {
    for (const p of trajectory(18, 1, 20)) expect(heightAt(p.x, 18, 1)).toBeCloseTo(p.y, 9);
  });
});

describe("safety parabola", () => {
  it("starts at the highest vertical shot and ends at the longest range", () => {
    expect(safetyParabola(0, 18)).toBeCloseTo(peakHeight(18, Math.PI / 2), 10);
    expect(safetyParabola(range(18, Math.PI / 4), 18)).toBeCloseTo(0, 10);
  });

  it("is never crossed and is touched by every path from 45° up", () => {
    for (let d = 5; d < 90; d += 5) {
      const gaps = trajectory(18, (d * Math.PI) / 180, 2000).map((p) => safetyParabola(p.x, 18) - p.y);
      const least = Math.min(...gaps);
      expect(least).toBeGreaterThan(-1e-9);
      if (d >= 45) expect(least).toBeLessThan(1e-3);
    }
  });

  it("splits points into two angles, one angle and none", () => {
    const x = 20;
    const top = safetyParabola(x, 18);
    expect(anglesThrough(x, top - 2, 18)).toHaveLength(2);
    expect(anglesThrough(x, top, 18)).toHaveLength(1);
    expect(anglesThrough(x, top + 0.5, 18)).toHaveLength(0);
  });

  it("is reached by aiming halfway between the target and the vertical", () => {
    const x = 20;
    const y = safetyParabola(x, 18);
    expect(anglesThrough(x, y, 18)[0]).toBeCloseTo((Math.PI / 2 + Math.atan2(y, x)) / 2, 6);
  });

  it("gives complementary angles on level ground", () => {
    const [low, high] = anglesThrough(20, 0, 18);
    expect(low + high).toBeCloseTo(Math.PI / 2, 10);
  });
});
