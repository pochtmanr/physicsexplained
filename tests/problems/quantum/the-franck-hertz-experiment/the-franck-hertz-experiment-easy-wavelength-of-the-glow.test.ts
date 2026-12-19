import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-franck-hertz-experiment/the-franck-hertz-experiment-easy-wavelength-of-the-glow";

describe("the-franck-hertz-experiment-easy-wavelength-of-the-glow", () => {
  it("computes λ = hc/E ≈ 253.0 nm", () => {
    expect(solve().lambda).toBeCloseTo(253.0286, 3);
  });
});
