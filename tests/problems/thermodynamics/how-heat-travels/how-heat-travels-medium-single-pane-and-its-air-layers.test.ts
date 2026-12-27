import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/how-heat-travels/how-heat-travels-medium-single-pane-and-its-air-layers";

describe("how-heat-travels-medium-single-pane-and-its-air-layers", () => {
  it("computes R_glass", () => {
    expect(solve().R_glass).toBeCloseTo(0.0041667, 6);
  });
  it("computes R_total", () => {
    expect(solve().R_total).toBeCloseTo(0.174167, 5);
  });
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(215.311, 2);
  });
  it("computes T_surface", () => {
    expect(solve().T_surface).toBeCloseTo(1.3397, 3);
  });
});
