import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-franck-hertz-experiment/the-franck-hertz-experiment-exam-reading-a-recorded-curve";

describe("the-franck-hertz-experiment-exam-reading-a-recorded-curve", () => {
  it("finds E_a = 4.90 eV", () => {
    expect(solve().E_a).toBeCloseTo(4.9, 6);
  });

  it("finds U_c = 2.10 V", () => {
    expect(solve().U_c).toBeCloseTo(2.1, 6);
  });

  it("finds λ ≈ 253.0 nm", () => {
    expect(solve().lambda).toBeCloseTo(253.0286, 3);
  });
});
