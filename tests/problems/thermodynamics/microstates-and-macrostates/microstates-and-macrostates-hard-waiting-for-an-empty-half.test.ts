import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/microstates-and-macrostates/microstates-and-macrostates-hard-waiting-for-an-empty-half";

describe("microstates-and-macrostates-hard-waiting-for-an-empty-half", () => {
  it("computes t_wait", () => {
    expect(solve().t_wait).toBeCloseTo(1152900000.0, -6);
  });
  it("computes N_U", () => {
    expect(solve().N_U).toBeCloseTo(88.49, 2);
  });
});
