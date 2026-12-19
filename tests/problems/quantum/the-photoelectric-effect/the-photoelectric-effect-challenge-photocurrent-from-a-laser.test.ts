import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-photoelectric-effect/the-photoelectric-effect-challenge-photocurrent-from-a-laser";

describe("the-photoelectric-effect-challenge-photocurrent-from-a-laser", () => {
  it("N = 1.019 × 10¹⁶ photons/s", () => expect(solve().N / 1e16).toBeCloseTo(1.01939, 4));
  it("I = 0.327 mA", () => expect(solve().I * 1e3).toBeCloseTo(0.32661, 4));
});
