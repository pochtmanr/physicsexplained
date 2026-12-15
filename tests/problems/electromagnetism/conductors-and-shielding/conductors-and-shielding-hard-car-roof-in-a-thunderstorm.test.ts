import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-hard-car-roof-in-a-thunderstorm";

describe("conductors-and-shielding-hard-car-roof-in-a-thunderstorm", () => {
  it("computes sigma", () => {
    expect(solve().sigma).toBeCloseTo(0.177, 4);
  });

  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(0.531, 4);
  });
});
