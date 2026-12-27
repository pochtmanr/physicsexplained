import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ideal-gas-law/the-ideal-gas-law-medium-the-tyre-after-the-motorway";

describe("the-ideal-gas-law-medium-the-tyre-after-the-motorway", () => {
  it("computes P1", () => {
    expect(solve().P1).toBeCloseTo(321, 6);
  });
  it("computes P2", () => {
    expect(solve().P2).toBeCloseTo(366.3474, 3);
  });
  it("computes g2", () => {
    expect(solve().g2).toBeCloseTo(265.3474, 3);
  });
});
