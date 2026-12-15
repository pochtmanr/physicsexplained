import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/gauss-law/gauss-law-easy-flux-from-enclosed-charge";

describe("gauss-law-easy-flux-from-enclosed-charge", () => {
  it("computes Q_enc", () => {
    expect(solve().Q_enc).toBeCloseTo(3.0, 4);
  });

  it("computes Phi", () => {
    expect(solve().Phi).toBeCloseTo(338.983050847458, 4);
  });
});
