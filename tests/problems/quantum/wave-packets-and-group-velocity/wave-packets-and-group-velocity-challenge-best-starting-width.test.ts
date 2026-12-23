import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/wave-packets-and-group-velocity/wave-packets-and-group-velocity-challenge-best-starting-width";

describe("wave-packets-and-group-velocity-challenge-best-starting-width", () => {
  it("computes sigma_0", () => {
    expect(solve().sigma_0).toBeCloseTo(0.24064, 4);
  });
  it("computes sigma_t", () => {
    expect(solve().sigma_t).toBeCloseTo(0.34032, 4);
  });
});
