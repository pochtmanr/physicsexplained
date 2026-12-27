import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/how-heat-travels/how-heat-travels-easy-brick-wall-heat-loss";

describe("how-heat-travels-easy-brick-wall-heat-loss", () => {
  it("computes dT", () => {
    expect(solve().dT).toBeCloseTo(16, 9);
  });
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(768, 6);
  });
});
