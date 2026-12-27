import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/microstates-and-macrostates/microstates-and-macrostates-challenge-two-small-solids";

describe("microstates-and-macrostates-challenge-two-small-solids", () => {
  it("computes Omega_all", () => {
    expect(solve().Omega_all).toBeCloseTo(3003, 6);
  });
  it("computes Omega_hot", () => {
    expect(solve().Omega_hot).toBeCloseTo(28, 6);
  });
  it("computes Omega_2", () => {
    expect(solve().Omega_2).toBeCloseTo(756, 6);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(27, 6);
  });
});
