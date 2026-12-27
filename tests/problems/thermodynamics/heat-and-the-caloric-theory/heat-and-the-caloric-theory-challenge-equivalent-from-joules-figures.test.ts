import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-and-the-caloric-theory/heat-and-the-caloric-theory-challenge-equivalent-from-joules-figures";

describe("heat-and-the-caloric-theory-challenge-equivalent-from-joules-figures", () => {
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(8225.91, 1);
  });
  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(1976.24, 1);
  });
  it("computes J", () => {
    expect(solve().J).toBeCloseTo(4.1624, 3);
  });
});
