import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/the-electric-field/the-electric-field-challenge-dipole-on-its-bisector";

describe("the-electric-field-challenge-dipole-on-its-bisector", () => {
  it("computes E_P", () => {
    expect(solve().E_P).toBeCloseTo(1017.16387782247, 4);
  });

  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(0.130610460683577, 4);
  });
});
