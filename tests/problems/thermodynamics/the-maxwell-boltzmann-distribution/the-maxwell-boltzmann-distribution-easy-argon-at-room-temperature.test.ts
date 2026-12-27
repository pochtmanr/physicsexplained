import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-maxwell-boltzmann-distribution/the-maxwell-boltzmann-distribution-easy-argon-at-room-temperature";

describe("the-maxwell-boltzmann-distribution-easy-argon-at-room-temperature", () => {
  it("computes vmp", () => {
    expect(solve().vmp).toBeCloseTo(353.4, 1);
  });
  it("computes vrms", () => {
    expect(solve().vrms).toBeCloseTo(432.8, 1);
  });
});
