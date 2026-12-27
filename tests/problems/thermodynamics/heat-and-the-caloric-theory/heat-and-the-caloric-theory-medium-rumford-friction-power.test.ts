import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-and-the-caloric-theory/heat-and-the-caloric-theory-medium-rumford-friction-power";

describe("heat-and-the-caloric-theory-medium-rumford-friction-power", () => {
  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(5.12576, 4);
  });
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(569.529, 2);
  });
});
