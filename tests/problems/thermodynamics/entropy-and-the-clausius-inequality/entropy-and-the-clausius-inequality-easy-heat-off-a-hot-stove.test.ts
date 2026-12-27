import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/entropy-and-the-clausius-inequality/entropy-and-the-clausius-inequality-easy-heat-off-a-hot-stove";

describe("entropy-and-the-clausius-inequality-easy-heat-off-a-hot-stove", () => {
  it("computes DS_h", () => {
    expect(solve().DS_h).toBeCloseTo(-10, 6);
  });
  it("computes DS_c", () => {
    expect(solve().DS_c).toBeCloseTo(17.0648, 3);
  });
  it("computes DS", () => {
    expect(solve().DS).toBeCloseTo(7.0648, 3);
  });
});
