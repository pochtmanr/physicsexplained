import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/how-heat-travels/how-heat-travels-exam-cooling-tea-by-newtons-law";

describe("how-heat-travels-exam-cooling-tea-by-newtons-law", () => {
  it("computes tau", () => {
    expect(solve().tau).toBeCloseTo(29.5956, 3);
  });
  it("computes T_2", () => {
    expect(solve().T_2).toBeCloseTo(41.7732, 3);
  });
  it("computes t_3", () => {
    expect(solve().t_3).toBeCloseTo(32.5141, 3);
  });
});
