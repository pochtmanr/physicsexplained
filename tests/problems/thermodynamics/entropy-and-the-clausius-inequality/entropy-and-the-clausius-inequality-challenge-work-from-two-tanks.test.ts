import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/entropy-and-the-clausius-inequality/entropy-and-the-clausius-inequality-challenge-work-from-two-tanks";

describe("entropy-and-the-clausius-inequality-challenge-work-from-two-tanks", () => {
  it("computes T_f", () => {
    expect(solve().T_f).toBeCloseTo(321.604, 2);
  });
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(116.9, 0);
  });
  it("computes DS", () => {
    expect(solve().DS).toBeCloseTo(363.0, 0);
  });
});
