import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-maxwell-boltzmann-distribution/the-maxwell-boltzmann-distribution-exam-sodium-in-a-flame";

describe("the-maxwell-boltzmann-distribution-exam-sodium-in-a-flame", () => {
  it("computes w", () => {
    expect(solve().w).toBeCloseTo(5.1, 1);
  });
  it("computes q", () => {
    expect(solve().q).toBeCloseTo(15.3, 1);
  });
  it("computes T_r", () => {
    expect(solve().T_r).toBeCloseTo(4272.6, 0);
  });
});
