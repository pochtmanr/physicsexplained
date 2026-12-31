import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ising-model/the-ising-model-easy-a-coupling-and-its-temperature";

describe("the-ising-model-easy-a-coupling-and-its-temperature", () => {
  it("computes Tc", () => {
    expect(solve().Tc / 65.8346).toBeCloseTo(1, 3);
  });
  it("computes dE", () => {
    expect(solve().dE / 20).toBeCloseTo(1, 3);
  });
});
