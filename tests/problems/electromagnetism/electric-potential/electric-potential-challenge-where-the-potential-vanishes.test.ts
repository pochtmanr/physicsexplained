import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/electric-potential/electric-potential-challenge-where-the-potential-vanishes";

describe("electric-potential-challenge-where-the-potential-vanishes", () => {
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(0.4, 4);
  });

  it("computes E", () => {
    expect(solve().E).toBeCloseTo(1123.75, 4);
  });
});
