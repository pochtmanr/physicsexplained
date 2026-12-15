import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/coulombs-law/coulombs-law-hard-net-force-on-a-line";

describe("coulombs-law-hard-net-force-on-a-line", () => {
  it("computes F_1", () => {
    expect(solve().F_1).toBeCloseTo(0.67425, 4);
  });

  it("computes F_2", () => {
    expect(solve().F_2).toBeCloseTo(0.4495, 4);
  });

  it("computes F_net", () => {
    expect(solve().F_net).toBeCloseTo(1.12375, 4);
  });
});
