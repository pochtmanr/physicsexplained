import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/boltzmanns-entropy-formula/boltzmanns-entropy-formula-challenge-what-the-swaps-leave-over";

describe("boltzmanns-entropy-formula-challenge-what-the-swaps-leave-over", () => {
  it("computes L", () => {
    expect(solve().L).toBeCloseTo(1.38629, 4);
  });
  it("computes l", () => {
    expect(solve().l).toBeCloseTo(7.4801, 3);
  });
  it("computes S", () => {
    expect(solve().S).toBeCloseTo(1.033, 3);
  });
});
