import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-partition-function/the-partition-function-medium-the-states-of-an-oxygen-atom";

describe("the-partition-function-medium-the-states-of-an-oxygen-atom", () => {
  it("computes Z", () => {
    expect(solve().Z).toBeCloseTo(6.74107, 4);
  });
  it("computes p", () => {
    expect(solve().p).toBeCloseTo(74.172, 2);
  });
  it("computes hot", () => {
    expect(solve().hot).toBeCloseTo(55.556, 2);
  });
});
