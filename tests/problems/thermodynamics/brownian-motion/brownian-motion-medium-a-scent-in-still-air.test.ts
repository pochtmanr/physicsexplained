import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/brownian-motion/brownian-motion-medium-a-scent-in-still-air";

describe("brownian-motion-medium-a-scent-in-still-air", () => {
  it("computes days", () => {
    expect(solve().days).toBeCloseTo(14.468, 2);
  });
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(26.833, 2);
  });
});
