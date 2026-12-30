import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-partition-function/the-partition-function-easy-protons-in-a-scanner";

describe("the-partition-function-easy-protons-in-a-scanner", () => {
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(1.97613, 4);
  });
  it("computes excess", () => {
    expect(solve().excess).toBeCloseTo(9.8806, 3);
  });
});
