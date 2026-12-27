import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/internal-energy-and-the-first-law/internal-energy-and-the-first-law-medium-stirred-vessel-that-leaks";

describe("internal-energy-and-the-first-law-medium-stirred-vessel-that-leaks", () => {
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(-5, 9);
  });
  it("computes dU", () => {
    expect(solve().dU).toBeCloseTo(3.8, 9);
  });
  it("computes dT", () => {
    expect(solve().dT).toBeCloseTo(0.45389, 4);
  });
});
