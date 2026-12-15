import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/gauss-law/gauss-law-medium-field-of-a-charged-wire";

describe("gauss-law-medium-field-of-a-charged-wire", () => {
  it("computes Q_enc", () => {
    expect(solve().Q_enc).toBeCloseTo(0.6, 4);
  });

  it("computes Phi", () => {
    expect(solve().Phi).toBeCloseTo(67.7966101694915, 4);
  });

  it("computes E", () => {
    expect(solve().E).toBeCloseTo(1079.01656333488, 4);
  });
});
