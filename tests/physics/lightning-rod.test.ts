import { describe, expect, it } from "vitest";
import { crossingDistance, fieldAheadOfTip, protectedDistance, reachOfField } from "@/lib/physics/lightning-rod";

describe("rolling sphere", () => {
  it("leaves the wedge under a sphere that leans on the rod", () => {
    // Centre of the sphere at (reach, R): its distance to the tip is R
    const reach = protectedDistance(10, 45);
    expect(Math.hypot(reach, 45 - 10)).toBeCloseTo(45, 9);
    expect(reach).toBeCloseTo(28.28, 2);
  });
  it("protects less higher up, nothing at the tip, and no more above R", () => {
    expect(protectedDistance(10, 45, 5)).toBeLessThan(protectedDistance(10, 45));
    expect(protectedDistance(10, 45, 10)).toBe(0);
    expect(protectedDistance(40, 20)).toBe(20);
  });
});

describe("field ahead of a rod", () => {
  const sharp = { height: 10, tip: 0.0005 };
  const blunt = { height: 10, tip: 0.01 };
  it("is three times the outer field for a hemisphere on the ground", () => {
    const boss = { height: 1, tip: 1 - 1e-6 };
    expect(fieldAheadOfTip(boss, 0)).toBeCloseTo(3, 3);
    // Hemisphere: 1 + 2(R/z)³
    expect(fieldAheadOfTip(boss, 1)).toBeCloseTo(1.25, 3);
  });
  it("falls back to the outer field far away", () => {
    expect(fieldAheadOfTip(sharp, 1000)).toBeCloseTo(1, 3);
  });
  it("adds up to the full voltage between tip and a point far above", () => {
    // The rod is at zero volts, so the integral from the tip is the potential there
    const top = 2000;
    let sum = 0;
    const n = 200000;
    const step = Math.log(1 + top / 1e-5) / n;
    for (let i = 0; i < n; i++) {
      const s = 1e-5 * (Math.exp((i + 0.5) * step) - 1);
      sum += fieldAheadOfTip(sharp, s) * (s + 1e-5) * step;
    }
    expect(sum / (top + sharp.height)).toBeCloseTo(1, 3);
  });
  it("is stronger at a sharp tip but weaker a little way ahead of it", () => {
    expect(fieldAheadOfTip(sharp, 0)).toBeGreaterThan(10 * fieldAheadOfTip(blunt, 0));
    const cross = crossingDistance(sharp, blunt);
    expect(cross).toBeGreaterThan(0.001);
    expect(cross).toBeLessThan(0.1);
    expect(fieldAheadOfTip(sharp, 0.1)).toBeLessThan(fieldAheadOfTip(blunt, 0.1));
  });
  it("finds how far a given field reaches", () => {
    const at = reachOfField(sharp, 1e4, 3e6);
    expect(1e4 * fieldAheadOfTip(sharp, at)).toBeCloseTo(3e6, 0);
    expect(reachOfField(blunt, 1e3, 3e6)).toBe(0);
  });
});
