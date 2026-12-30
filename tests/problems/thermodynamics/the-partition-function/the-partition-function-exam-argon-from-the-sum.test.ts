import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-partition-function/the-partition-function-exam-argon-from-the-sum";

describe("the-partition-function-exam-argon-from-the-sum", () => {
  it("computes lam", () => {
    expect(solve().lam).toBeCloseTo(15.9447, 3);
  });
  it("computes cells", () => {
    expect(solve().cells).toBeCloseTo(1.02204, 4);
  });
  it("computes F", () => {
    expect(solve().F).toBeCloseTo(-42.7503, 3);
  });
  it("computes S", () => {
    expect(solve().S).toBeCloseTo(154.972, 2);
  });
});
