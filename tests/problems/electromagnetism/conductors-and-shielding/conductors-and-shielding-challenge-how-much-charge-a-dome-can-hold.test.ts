import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-challenge-how-much-charge-a-dome-can-hold";

describe("conductors-and-shielding-challenge-how-much-charge-a-dome-can-hold", () => {
  it("computes sigma", () => {
    expect(solve().sigma).toBeCloseTo(26.55, 4);
  });

  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(7.50683564575281, 4);
  });

  it("computes V", () => {
    expect(solve().V).toBeCloseTo(450000.0, 4);
  });
});
