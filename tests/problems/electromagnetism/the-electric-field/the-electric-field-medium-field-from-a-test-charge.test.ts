import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/the-electric-field/the-electric-field-medium-field-from-a-test-charge";

describe("the-electric-field-medium-field-from-a-test-charge", () => {
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(300000.0, 4);
  });

  it("computes F_2", () => {
    expect(solve().F_2).toBeCloseTo(1.5, 4);
  });

  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(1.33481646273637, 4);
  });
});
