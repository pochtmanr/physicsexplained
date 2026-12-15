import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/electric-potential/electric-potential-easy-potential-near-a-point-charge";

describe("electric-potential-easy-potential-near-a-point-charge", () => {
  it("computes V", () => {
    expect(solve().V).toBeCloseTo(179.8, 4);
  });
});
