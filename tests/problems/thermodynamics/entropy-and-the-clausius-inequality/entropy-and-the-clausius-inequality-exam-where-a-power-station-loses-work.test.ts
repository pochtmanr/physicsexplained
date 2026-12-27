import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/entropy-and-the-clausius-inequality/entropy-and-the-clausius-inequality-exam-where-a-power-station-loses-work";

describe("entropy-and-the-clausius-inequality-exam-where-a-power-station-loses-work", () => {
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(400, 6);
  });
  it("computes DS", () => {
    expect(solve().DS).toBeCloseTo(0.76543, 4);
  });
  it("computes W_lost", () => {
    expect(solve().W_lost).toBeCloseTo(229.63, 1);
  });
  it("computes share", () => {
    expect(solve().share).toBeCloseTo(0.6353, 3);
  });
});
