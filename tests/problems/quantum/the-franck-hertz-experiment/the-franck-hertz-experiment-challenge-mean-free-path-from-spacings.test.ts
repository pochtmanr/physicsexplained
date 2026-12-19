import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-franck-hertz-experiment/the-franck-hertz-experiment-challenge-mean-free-path-from-spacings";

describe("the-franck-hertz-experiment-challenge-mean-free-path-from-spacings", () => {
  it("computes λ/L ≈ 0.00335", () => {
    expect(solve().ratio).toBeCloseTo(0.0033516, 6);
  });

  it("computes λ ≈ 23.5 µm", () => {
    expect(solve().lambda).toBeCloseTo(23.461, 2);
  });
});
