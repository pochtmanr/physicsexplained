import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/electric-potential/electric-potential-exam-closest-approach";

describe("electric-potential-exam-closest-approach", () => {
  it("computes K_0", () => {
    expect(solve().K_0).toBeCloseTo(0.16, 4);
  });

  it("computes r_min", () => {
    expect(solve().r_min).toBeCloseTo(0.04495, 4);
  });

  it("computes v", () => {
    expect(solve().v).toBeCloseTo(0.593565497649586, 4);
  });
});
