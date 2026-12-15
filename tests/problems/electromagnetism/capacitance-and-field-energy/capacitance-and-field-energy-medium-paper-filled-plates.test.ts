import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/capacitance-and-field-energy/capacitance-and-field-energy-medium-paper-filled-plates";

describe("capacitance-and-field-energy-medium-paper-filled-plates", () => {
  it("computes C", () => {
    expect(solve().C).toBeCloseTo(5.31, 4);
  });

  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(47.79, 4);
  });
});
