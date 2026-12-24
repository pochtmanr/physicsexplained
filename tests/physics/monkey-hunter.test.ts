import { describe, expect, it } from "vitest";
import { aimedShot, fallenBy, slowestHit } from "@/lib/physics/monkey-hunter";
import { position } from "@/lib/physics/projectile";

describe("monkey and hunter", () => {
  it("puts dart and target at the same height when the dart arrives", () => {
    for (const speed of [11, 16, 28]) {
      const s = aimedShot(speed, 9, 5);
      expect(position(s.tCross, speed, Math.atan2(5, 9)).y).toBeCloseTo(s.meetY, 10);
      expect(s.meets).toBe(true);
    }
  });

  it("gives the numbers quoted in the article and the guide", () => {
    expect(aimedShot(16, 9, 5).tCross).toBeCloseTo(0.64, 2);
    expect(fallenBy(aimedShot(16, 9, 5).tCross)).toBeCloseTo(2.03, 2);
    expect(fallenBy(aimedShot(28, 9, 5).tCross)).toBeCloseTo(0.66, 2);
    expect(slowestHit(9, 5)).toBeCloseTo(10.2, 1);
  });

  it("falls short just below the slowest speed, before the target lands", () => {
    const slow = aimedShot(slowestHit(9, 5) - 0.1, 9, 5);
    expect(slow.meets).toBe(false);
    expect(slow.vx * slow.endT).toBeLessThan(9);
    expect(fallenBy(slow.endT)).toBeLessThan(5);
    expect(aimedShot(slowestHit(9, 5) + 0.1, 9, 5).meets).toBe(true);
  });
});
