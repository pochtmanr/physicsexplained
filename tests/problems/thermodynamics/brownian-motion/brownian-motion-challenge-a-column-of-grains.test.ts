import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/brownian-motion/brownian-motion-challenge-a-column-of-grains";

describe("brownian-motion-challenge-a-column-of-grains", () => {
  it("computes w", () => {
    expect(solve().w).toBeCloseTo(8.0929, 3);
  });
  it("computes H", () => {
    expect(solve().H).toBeCloseTo(42.4476, 2);
  });
  it("computes N", () => {
    expect(solve().N).toBeCloseTo(7.0912, 3);
  });
});
