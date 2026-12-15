import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/the-electric-field/the-electric-field-hard-two-charges-at-right-angles";

describe("the-electric-field-hard-two-charges-at-right-angles", () => {
  it("computes E_1", () => {
    expect(solve().E_1).toBeCloseTo(799.111111111111, 4);
  });

  it("computes E_2", () => {
    expect(solve().E_2).toBeCloseTo(215.76, 4);
  });

  it("computes E_x", () => {
    expect(solve().E_x).toBeCloseTo(172.608, 4);
  });

  it("computes E_y", () => {
    expect(solve().E_y).toBeCloseTo(669.655111111111, 4);
  });

  it("computes E_net", () => {
    expect(solve().E_net).toBeCloseTo(691.542832730724, 4);
  });
});
