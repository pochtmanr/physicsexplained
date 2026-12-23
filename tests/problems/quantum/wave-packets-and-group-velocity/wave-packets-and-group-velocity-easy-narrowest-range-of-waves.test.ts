import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/wave-packets-and-group-velocity/wave-packets-and-group-velocity-easy-narrowest-range-of-waves";

describe("wave-packets-and-group-velocity-easy-narrowest-range-of-waves", () => {
  it("computes sigma_k", () => {
    expect(solve().sigma_k).toBeCloseTo(2.5, 3);
  });
  it("computes fraction", () => {
    expect(solve().fraction).toBeCloseTo(0.39789, 4);
  });
});
