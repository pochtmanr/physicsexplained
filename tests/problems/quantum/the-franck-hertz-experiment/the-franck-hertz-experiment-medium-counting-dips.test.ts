import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-franck-hertz-experiment/the-franck-hertz-experiment-medium-counting-dips";

describe("the-franck-hertz-experiment-medium-counting-dips", () => {
  it("puts the first dip at 6.99 V", () => {
    expect(solve().U_1).toBeCloseTo(6.99, 6);
  });

  it("counts 5 dips below 30 V", () => {
    expect(solve().N).toBe(5);
  });
});
