import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-maxwell-boltzmann-distribution/the-maxwell-boltzmann-distribution-challenge-more-than-the-factor-says";

describe("the-maxwell-boltzmann-distribution-challenge-more-than-the-factor-says", () => {
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(10.0576, 3);
  });
  it("computes w", () => {
    expect(solve().w).toBeCloseTo(4.286, 2);
  });
  it("computes q", () => {
    expect(solve().q).toBeCloseTo(16.1, 1);
  });
});
