import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/internal-energy-and-the-first-law/internal-energy-and-the-first-law-hard-two-routes-and-back";

describe("internal-energy-and-the-first-law-hard-two-routes-and-back", () => {
  it("computes dU", () => {
    expect(solve().dU).toBeCloseTo(500, 9);
  });
  it("computes Q2", () => {
    expect(solve().Q2).toBeCloseTo(350, 9);
  });
  it("computes W3", () => {
    expect(solve().W3).toBeCloseTo(-120, 9);
  });
});
