import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-partition-function/the-partition-function-hard-the-extra-heat-of-nitric-oxide";

describe("the-partition-function-hard-the-extra-heat-of-nitric-oxide", () => {
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(0.8615, 4);
  });
  it("computes C", () => {
    expect(solve().C).toBeCloseTo(1.2884, 3);
  });
  it("computes C_P", () => {
    expect(solve().C_P).toBeCloseTo(30.398, 2);
  });
});
