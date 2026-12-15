import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/method-of-images/method-of-images-easy-pull-of-a-grounded-plate";

describe("method-of-images-easy-pull-of-a-grounded-plate", () => {
  it("computes F", () => {
    expect(solve().F).toBeCloseTo(8.99, 4);
  });
});
