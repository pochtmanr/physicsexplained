import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/gauss-law/gauss-law-exam-inside-a-geiger-tube";

describe("gauss-law-exam-inside-a-geiger-tube", () => {
  it("computes Q_enc", () => {
    expect(solve().Q_enc).toBeCloseTo(0.2, 4);
  });

  it("computes E_a", () => {
    expect(solve().E_a).toBeCloseTo(719344.375556589, 4);
  });

  it("computes E_b", () => {
    expect(solve().E_b).toBeCloseTo(3596.72187778295, 4);
  });

  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(200.0, 4);
  });
});
