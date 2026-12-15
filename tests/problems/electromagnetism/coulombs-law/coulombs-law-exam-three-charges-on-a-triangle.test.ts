import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/coulombs-law/coulombs-law-exam-three-charges-on-a-triangle";

describe("coulombs-law-exam-three-charges-on-a-triangle", () => {
  it("computes F_pair", () => {
    expect(solve().F_pair).toBeCloseTo(0.899, 4);
  });

  it("computes F_net", () => {
    expect(solve().F_net).toBeCloseTo(1.557114, 4);
  });
});
