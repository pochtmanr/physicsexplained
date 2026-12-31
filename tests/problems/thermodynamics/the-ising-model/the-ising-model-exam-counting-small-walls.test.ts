import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ising-model/the-ising-model-exam-counting-small-walls";

describe("the-ising-model-exam-counting-small-walls", () => {
  it("computes w4", () => {
    expect(solve().w4 / 1.27263).toBeCloseTo(1, 3);
  });
  it("computes w6", () => {
    expect(solve().w6 / 0.1816).toBeCloseTo(1, 3);
  });
  it("computes loss", () => {
    expect(solve().loss / 2.90847).toBeCloseTo(1, 3);
  });
  it("computes exact", () => {
    expect(solve().exact / 2.9741).toBeCloseTo(1, 3);
  });
});
