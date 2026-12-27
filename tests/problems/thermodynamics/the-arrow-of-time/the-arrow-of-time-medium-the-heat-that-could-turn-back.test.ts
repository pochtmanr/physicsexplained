import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-arrow-of-time/the-arrow-of-time-medium-the-heat-that-could-turn-back";

describe("the-arrow-of-time-medium-the-heat-that-could-turn-back", () => {
  it("computes dS", () => {
    expect(solve().dS).toBeCloseTo(0.0222469, 6);
  });
  it("computes s", () => {
    expect(solve().s).toBeCloseTo(1.61134, 4);
  });
  it("computes odds", () => {
    expect(solve().odds).toBeCloseTo(5.00952, 4);
  });
});
