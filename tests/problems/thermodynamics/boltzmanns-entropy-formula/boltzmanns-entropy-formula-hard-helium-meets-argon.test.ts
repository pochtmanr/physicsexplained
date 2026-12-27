import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/boltzmanns-entropy-formula/boltzmanns-entropy-formula-hard-helium-meets-argon";

describe("boltzmanns-entropy-formula-hard-helium-meets-argon", () => {
  it("computes DS_he", () => {
    expect(solve().DS_he).toBeCloseTo(5.7628, 3);
  });
  it("computes DS_ar", () => {
    expect(solve().DS_ar).toBeCloseTo(3.5877, 3);
  });
  it("computes DS", () => {
    expect(solve().DS).toBeCloseTo(9.3505, 3);
  });
});
