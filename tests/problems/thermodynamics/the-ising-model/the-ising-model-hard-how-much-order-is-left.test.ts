import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ising-model/the-ising-model-hard-how-much-order-is-left";

describe("the-ising-model-hard-how-much-order-is-left", () => {
  it("computes m", () => {
    expect(solve().m / 0.911319).toBeCloseTo(1, 3);
  });
  it("computes up", () => {
    expect(solve().up / 95.566).toBeCloseTo(1, 3);
  });
  it("computes Th", () => {
    expect(solve().Th / 2.267405).toBeCloseTo(1, 3);
  });
});
