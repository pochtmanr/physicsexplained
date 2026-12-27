import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-maxwell-boltzmann-distribution/the-maxwell-boltzmann-distribution-hard-the-tail-at-twice-the-temperature";

describe("the-maxwell-boltzmann-distribution-hard-the-tail-at-twice-the-temperature", () => {
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(5.613, 3);
  });
  it("computes r", () => {
    expect(solve().r).toBeCloseTo(5.852, 2);
  });
});
