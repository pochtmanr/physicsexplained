import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/how-heat-travels/how-heat-travels-hard-hand-on-steel-and-on-wood";

describe("how-heat-travels-hard-hand-on-steel-and-on-wood", () => {
  it("computes e_steel", () => {
    expect(solve().e_steel).toBeCloseTo(13131.3, 0);
  });
  it("computes Tc_steel", () => {
    expect(solve().Tc_steel).toBeCloseTo(20.9199, 3);
  });
  it("computes e_wood", () => {
    expect(solve().e_wood).toBeCloseTo(391.152, 2);
  });
  it("computes Tc_wood", () => {
    expect(solve().Tc_wood).toBeCloseTo(29.3448, 3);
  });
});
