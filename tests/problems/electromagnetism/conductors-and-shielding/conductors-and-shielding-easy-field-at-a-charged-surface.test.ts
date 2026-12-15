import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-easy-field-at-a-charged-surface";

describe("conductors-and-shielding-easy-field-at-a-charged-surface", () => {
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(225988.700564972, 4);
  });
});
