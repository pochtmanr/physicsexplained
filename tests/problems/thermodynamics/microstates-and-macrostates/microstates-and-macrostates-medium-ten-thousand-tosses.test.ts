import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/microstates-and-macrostates/microstates-and-macrostates-medium-ten-thousand-tosses";

describe("microstates-and-macrostates-medium-ten-thousand-tosses", () => {
  it("computes sigma", () => {
    expect(solve().sigma).toBeCloseTo(50, 6);
  });
  it("computes z", () => {
    expect(solve().z).toBeCloseTo(1.34, 6);
  });
  it("computes N_new", () => {
    expect(solve().N_new).toBeCloseTo(1000000.0, 0);
  });
});
