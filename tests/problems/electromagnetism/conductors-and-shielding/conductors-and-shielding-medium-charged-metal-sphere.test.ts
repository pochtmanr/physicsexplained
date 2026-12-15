import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-medium-charged-metal-sphere";

describe("conductors-and-shielding-medium-charged-metal-sphere", () => {
  it("computes sigma", () => {
    expect(solve().sigma).toBeCloseTo(0.238732414637843, 4);
  });

  it("computes E", () => {
    expect(solve().E).toBeCloseTo(26975.4140833721, 4);
  });
});
