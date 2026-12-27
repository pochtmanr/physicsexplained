import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/microstates-and-macrostates/microstates-and-macrostates-easy-eight-molecules";

describe("microstates-and-macrostates-easy-eight-molecules", () => {
  it("computes Omega_all", () => {
    expect(solve().Omega_all).toBeCloseTo(256, 6);
  });
  it("computes Omega_even", () => {
    expect(solve().Omega_even).toBeCloseTo(70, 6);
  });
  it("computes P_even", () => {
    expect(solve().P_even).toBeCloseTo(0.2734, 4);
  });
});
