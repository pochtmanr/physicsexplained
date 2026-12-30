import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/free-energies-and-maxwells-demon/free-energies-and-maxwells-demon-hard-salt-on-the-road";

describe("free-energies-and-maxwells-demon-hard-salt-on-the-road", () => {
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(0.0347826, 6);
  });
  it("computes sink", () => {
    expect(solve().sink).toBeCloseTo(0.294333, 4);
  });
  it("computes Tf", () => {
    expect(solve().Tf).toBeCloseTo(269.544, 2);
  });
  it("computes drop", () => {
    expect(solve().drop).toBeCloseTo(3.6057, 3);
  });
});
