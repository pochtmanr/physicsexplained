import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/internal-energy-and-the-first-law/internal-energy-and-the-first-law-exam-boiling-in-the-open";

describe("internal-energy-and-the-first-law-exam-boiling-in-the-open", () => {
  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(565, 6);
  });
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(42.3032, 3);
  });
  it("computes dU", () => {
    expect(solve().dU).toBeCloseTo(522.6968, 3);
  });
  it("computes share", () => {
    expect(solve().share).toBeCloseTo(7.4873, 3);
  });
});
