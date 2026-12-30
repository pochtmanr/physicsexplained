import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/free-energies-and-maxwells-demon/free-energies-and-maxwells-demon-easy-wiping-a-gigabyte";

describe("free-energies-and-maxwells-demon-easy-wiping-a-gigabyte", () => {
  it("computes q", () => {
    expect(solve().q).toBeCloseTo(2.87098, 4);
  });
  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(22.9678, 3);
  });
});
