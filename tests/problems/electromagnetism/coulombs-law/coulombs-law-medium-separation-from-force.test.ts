import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/coulombs-law/coulombs-law-medium-separation-from-force";

describe("coulombs-law-medium-separation-from-force", () => {
  it("computes kq2", () => {
    expect(solve().kq2).toBeCloseTo(0.14384, 4);
  });

  it("computes r", () => {
    expect(solve().r).toBeCloseTo(0.199889, 4);
  });
});
