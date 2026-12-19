import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-photoelectric-effect/the-photoelectric-effect-hard-planck-constant-from-two-measurements";

describe("the-photoelectric-effect-hard-planck-constant-from-two-measurements", () => {
  it("Δν = 2.498 × 10¹⁴ Hz", () => expect(solve().delta_nu / 1e14).toBeCloseTo(2.49833, 4));
  it("h = 6.60 × 10⁻³⁴ J·s, within 0.4 % of the exact value", () => {
    expect(solve().h).toBeCloseTo(6.6047, 3);
    expect(Math.abs(solve().h / 6.62607015 - 1)).toBeLessThan(0.004);
  });
  it("φ = 4 × 1.03 − 1.83 = 2.29 eV (ν₁/Δν is exactly 4)", () => expect(solve().phi).toBeCloseTo(2.29, 6));
});
