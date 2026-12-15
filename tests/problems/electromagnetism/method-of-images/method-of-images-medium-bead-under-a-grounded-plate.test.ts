import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/method-of-images/method-of-images-medium-bead-under-a-grounded-plate";

describe("method-of-images-medium-bead-under-a-grounded-plate", () => {
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(0.4905, 4);
  });

  it("computes d", () => {
    expect(solve().d).toBeCloseTo(1.07028724220925, 4);
  });
});
