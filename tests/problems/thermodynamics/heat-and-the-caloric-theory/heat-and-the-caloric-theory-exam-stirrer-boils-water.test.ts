import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-and-the-caloric-theory/heat-and-the-caloric-theory-exam-stirrer-boils-water";

describe("heat-and-the-caloric-theory-exam-stirrer-boils-water", () => {
  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(669.76, 2);
  });
  it("computes t", () => {
    expect(solve().t).toBeCloseTo(18.6044, 3);
  });
  it("computes steam", () => {
    expect(solve().steam).toBeCloseTo(79.646, 2);
  });
});
