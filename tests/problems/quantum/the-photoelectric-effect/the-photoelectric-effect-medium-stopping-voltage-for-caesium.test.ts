import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-photoelectric-effect/the-photoelectric-effect-medium-stopping-voltage-for-caesium";

describe("the-photoelectric-effect-medium-stopping-voltage-for-caesium", () => {
  it("V_s = 3.061 − 2.14 = 0.921 V", () => expect(solve().V_s).toBeCloseTo(0.92133, 4));
  it("λ₀ = 1239.84/2.14 = 579 nm", () => expect(solve().lambda_0).toBeCloseTo(579.364, 2));
});
