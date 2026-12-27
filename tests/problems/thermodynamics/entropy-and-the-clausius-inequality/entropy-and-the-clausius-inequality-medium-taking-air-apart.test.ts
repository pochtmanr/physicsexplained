import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/entropy-and-the-clausius-inequality/entropy-and-the-clausius-inequality-medium-taking-air-apart";

describe("entropy-and-the-clausius-inequality-medium-taking-air-apart", () => {
  it("computes DS_mix", () => {
    expect(solve().DS_mix).toBeCloseTo(4.2731, 3);
  });
  it("computes W_min", () => {
    expect(solve().W_min).toBeCloseTo(1281.9, 0);
  });
});
