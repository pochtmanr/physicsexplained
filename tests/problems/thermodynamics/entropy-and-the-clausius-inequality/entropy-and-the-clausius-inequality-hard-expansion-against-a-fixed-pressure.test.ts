import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/entropy-and-the-clausius-inequality/entropy-and-the-clausius-inequality-hard-expansion-against-a-fixed-pressure";

describe("entropy-and-the-clausius-inequality-hard-expansion-against-a-fixed-pressure", () => {
  it("computes DS_gas", () => {
    expect(solve().DS_gas).toBeCloseTo(7.618, 3);
  });
  it("computes DS_bath", () => {
    expect(solve().DS_bath).toBeCloseTo(-4.9884, 3);
  });
  it("computes W_lost", () => {
    expect(solve().W_lost).toBeCloseTo(788.9, 0);
  });
});
