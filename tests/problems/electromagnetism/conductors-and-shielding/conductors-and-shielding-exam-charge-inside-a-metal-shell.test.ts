import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-exam-charge-inside-a-metal-shell";

describe("conductors-and-shielding-exam-charge-inside-a-metal-shell", () => {
  it("computes sigma_in", () => {
    expect(solve().sigma_in).toBeCloseTo(-0.318309886183791, 4);
  });

  it("computes sigma_out", () => {
    expect(solve().sigma_out).toBeCloseTo(0.221048532072077, 4);
  });

  it("computes E_a", () => {
    expect(solve().E_a).toBeCloseTo(143868.875111318, 4);
  });

  it("computes E_b", () => {
    expect(solve().E_b).toBeCloseTo(3996.35764198105, 4);
  });
});
