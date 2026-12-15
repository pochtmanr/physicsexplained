import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/the-electric-field/the-electric-field-easy-field-of-a-point-charge";

describe("the-electric-field-easy-field-of-a-point-charge", () => {
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(499.444444444445, 4);
  });
});
