import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-and-the-caloric-theory/heat-and-the-caloric-theory-hard-joule-twenty-descents";

describe("heat-and-the-caloric-theory-hard-joule-twenty-descents", () => {
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(8256.1, 1);
  });
  it("computes dT", () => {
    expect(solve().dT).toBeCloseTo(312.07, 1);
  });
  it("computes dT_one", () => {
    expect(solve().dT_one).toBeCloseTo(15.603, 2);
  });
});
