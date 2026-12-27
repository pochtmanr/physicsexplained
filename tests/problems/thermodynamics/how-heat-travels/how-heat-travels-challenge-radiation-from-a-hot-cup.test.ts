import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/how-heat-travels/how-heat-travels-challenge-radiation-from-a-hot-cup";

describe("how-heat-travels-challenge-radiation-from-a-hot-cup", () => {
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(10.9084, 3);
  });
  it("computes h_exact", () => {
    expect(solve().h_exact).toBeCloseTo(7.10183, 4);
  });
  it("computes h_small", () => {
    expect(solve().h_small).toBeCloseTo(5.25655, 4);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(1.35104, 4);
  });
});
