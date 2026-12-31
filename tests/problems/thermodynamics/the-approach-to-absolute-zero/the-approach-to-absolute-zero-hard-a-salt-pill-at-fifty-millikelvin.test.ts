import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-approach-to-absolute-zero/the-approach-to-absolute-zero-hard-a-salt-pill-at-fifty-millikelvin";

describe("the-approach-to-absolute-zero-hard-a-salt-pill-at-fifty-millikelvin", () => {
  it("computes Boff", () => {
    expect(solve().Boff).toBeCloseTo(2.00042, 4);
  });
  it("computes Tf", () => {
    expect(solve().Tf).toBeCloseTo(26.644, 2);
  });
  it("computes Bhold", () => {
    expect(solve().Bhold).toBeCloseTo(0.06511, 4);
  });
});
