import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/coulombs-law/coulombs-law-challenge-where-the-force-vanishes";

describe("coulombs-law-challenge-where-the-force-vanishes", () => {
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(2, 4);
  });

  it("computes x", () => {
    expect(solve().x).toBeCloseTo(0.4, 4);
  });
});
