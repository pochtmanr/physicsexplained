import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/electric-potential/electric-potential-medium-balancing-an-oil-drop";

describe("electric-potential-medium-balancing-an-oil-drop", () => {
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(40875.0, 4);
  });

  it("computes V", () => {
    expect(solve().V).toBeCloseTo(408.75, 4);
  });
});
