import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/black-body-radiation/black-body-radiation-challenge-plancks-h-and-k";

describe("black-body-radiation-challenge-plancks-h-and-k", () => {
  it("computes h/k", () => {
    expect(solve().h_over_k).toBeCloseTo(4.8659, 3);
  });

  it("recovers Planck's 1901 k ≈ 1.346 × 10⁻²³ J/K", () => {
    expect(solve().k).toBeCloseTo(1.347, 2);
  });

  it("recovers Planck's 1901 h ≈ 6.55 × 10⁻³⁴ J·s", () => {
    expect(solve().h).toBeCloseTo(6.55, 2);
  });
});
