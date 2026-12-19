import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/black-body-radiation/black-body-radiation-hard-planck-versus-rayleigh-jeans";

describe("black-body-radiation-hard-planck-versus-rayleigh-jeans", () => {
  it("computes x = hc/(λkT) ≈ 4.96", () => {
    expect(solve().x).toBeCloseTo(4.9601, 3);
  });

  it("finds Planck about 1/28.5 of Rayleigh–Jeans", () => {
    expect(solve().ratio).toBeCloseTo(0.035027, 5);
  });
});
