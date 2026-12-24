import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/relativity/maxwell-and-the-speed-of-light/maxwell-and-the-speed-of-light-medium-hertz-nodes";

describe("maxwell-and-the-speed-of-light-medium-hertz-nodes", () => {
  it("computes lambda", () => {
    expect(solve().lambda).toBeCloseTo(65.3333, 3);
  });
  it("computes f", () => {
    expect(solve().f).toBeCloseTo(458.8653, 3);
  });
  it("computes lambda_p", () => {
    expect(solve().lambda_p).toBeCloseTo(38.6588, 3);
  });
});
