import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/microstates-and-macrostates/microstates-and-macrostates-exam-heat-that-flows-back";

describe("microstates-and-macrostates-exam-heat-that-flows-back", () => {
  it("computes DS_c", () => {
    expect(solve().DS_c).toBeCloseTo(241.37, 2);
  });
  it("computes DS_h", () => {
    expect(solve().DS_h).toBeCloseTo(-233.58, 2);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(2407.06, 1);
  });
});
