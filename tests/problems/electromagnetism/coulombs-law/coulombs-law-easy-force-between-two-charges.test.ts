import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/coulombs-law/coulombs-law-easy-force-between-two-charges";

describe("coulombs-law-easy-force-between-two-charges", () => {
  it("computes F", () => {
    expect(solve().F).toBeCloseTo(2.39733, 4);
  });
});
