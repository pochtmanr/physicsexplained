import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/free-energies-and-maxwells-demon/free-energies-and-maxwells-demon-medium-ice-in-the-freezer";

describe("free-energies-and-maxwells-demon-medium-ice-in-the-freezer", () => {
  it("computes dS", () => {
    expect(solve().dS).toBeCloseTo(22.0026, 3);
  });
  it("computes tdS", () => {
    expect(solve().tdS).toBeCloseTo(5613.96, 1);
  });
  it("computes dG", () => {
    expect(solve().dG).toBeCloseTo(396.046, 2);
  });
});
