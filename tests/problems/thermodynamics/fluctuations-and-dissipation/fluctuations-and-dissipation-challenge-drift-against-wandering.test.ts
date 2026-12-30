import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/fluctuations-and-dissipation/fluctuations-and-dissipation-challenge-drift-against-wandering";

describe("fluctuations-and-dissipation-challenge-drift-against-wandering", () => {
  it("computes D", () => {
    expect(solve().D).toBeCloseTo(3.0865, 2);
  });
  it("computes t", () => {
    expect(solve().t).toBeCloseTo(27.436, 2);
  });
});
