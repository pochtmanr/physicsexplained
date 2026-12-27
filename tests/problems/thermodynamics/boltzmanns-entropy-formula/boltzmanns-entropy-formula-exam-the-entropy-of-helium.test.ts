import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/boltzmanns-entropy-formula/boltzmanns-entropy-formula-exam-the-entropy-of-helium";

describe("boltzmanns-entropy-formula-exam-the-entropy-of-helium", () => {
  it("computes lam", () => {
    expect(solve().lam).toBeCloseTo(50.376, 1);
  });
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(41.43, 2);
  });
  it("computes S", () => {
    expect(solve().S).toBeCloseTo(126.279, 1);
  });
});
