import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/free-energies-and-maxwells-demon/free-energies-and-maxwells-demon-challenge-a-demon-with-poor-eyes";

describe("free-energies-and-maxwells-demon-challenge-a-demon-with-poor-eyes", () => {
  it("computes right", () => {
    expect(solve().right).toBeCloseTo(2.43457, 4);
  });
  it("computes wrong", () => {
    expect(solve().wrong).toBeCloseTo(-6.66621, 4);
  });
  it("computes mean", () => {
    expect(solve().mean).toBeCloseTo(1.52449, 4);
  });
  it("computes net", () => {
    expect(solve().net).toBeCloseTo(-1.34648, 4);
  });
});
