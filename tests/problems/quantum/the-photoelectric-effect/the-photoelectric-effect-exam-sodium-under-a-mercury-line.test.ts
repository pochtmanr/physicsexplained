import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-photoelectric-effect/the-photoelectric-effect-exam-sodium-under-a-mercury-line";

describe("the-photoelectric-effect-exam-sodium-under-a-mercury-line", () => {
  it("λ₀ = 450.9 nm, so 253.7 nm frees electrons", () => expect(solve().lambda_0).toBeCloseTo(450.851, 2));
  it("K_max = 4.887 − 2.75 = 2.137 eV", () => expect(solve().K_max).toBeCloseTo(2.13703, 4));
  it("v_max = 8.67 × 10⁵ m/s", () => expect(solve().v_max / 1e5).toBeCloseTo(8.6699, 3));
  it("v_col = 4.73 × 10⁵ m/s after climbing 1.50 V", () => expect(solve().v_col / 1e5).toBeCloseTo(4.7336, 3));
});
