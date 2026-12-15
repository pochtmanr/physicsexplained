import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/gauss-law/gauss-law-hard-inside-a-charged-ball";

describe("gauss-law-hard-inside-a-charged-ball", () => {
  it("computes Q_enc", () => {
    expect(solve().Q_enc).toBeCloseTo(0.1, 4);
  });

  it("computes E_in", () => {
    expect(solve().E_in).toBeCloseTo(359672.187778294, 4);
  });

  it("computes E_out", () => {
    expect(solve().E_out).toBeCloseTo(79927.152839621, 4);
  });
});
