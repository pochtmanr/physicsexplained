import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-arrow-of-time/the-arrow-of-time-exam-the-bead-that-ran-ahead";

describe("the-arrow-of-time-exam-the-bead-that-ran-ahead", () => {
  it("computes s", () => {
    expect(solve().s).toBeCloseTo(-2.39042, 4);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(0.0915913, 6);
  });
  it("computes p", () => {
    expect(solve().p).toBeCloseTo(0.0839062, 6);
  });
});
