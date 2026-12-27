import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-maxwell-boltzmann-distribution/the-maxwell-boltzmann-distribution-medium-two-lines-of-silver";

describe("the-maxwell-boltzmann-distribution-medium-two-lines-of-silver", () => {
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(700.13, 1);
  });
  it("computes T", () => {
    expect(solve().T).toBeCloseTo(1589.3, 0);
  });
});
