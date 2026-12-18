import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/circular-motion/circular-motion-challenge-banked-curve-without-friction";

describe("circular-motion-challenge-banked-curve-without-friction", () => {
  it("computes a_c", () => {
    expect(solve().a_c / 2.62769).toBeCloseTo(1, 4);
  });
  it("computes v", () => {
    expect(solve().v / 17.75733).toBeCloseTo(1, 4);
  });
  it("computes F_N", () => {
    expect(solve().F_N / 10152.59).toBeCloseTo(1, 4);
  });
});
