import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-einstein-condensation/bose-einstein-condensation-challenge-a-thermometer-in-free-flight";

describe("bose-einstein-condensation-challenge-a-thermometer-in-free-flight", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.speed).toBeCloseTo(4.691, 2);
    expect(s.temperature).toBeCloseTo(230.0, 0);
    expect(s.share).toBeCloseTo(0.496, 2);
  });
});
