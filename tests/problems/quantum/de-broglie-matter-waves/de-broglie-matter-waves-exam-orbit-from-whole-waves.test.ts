import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/quantum/de-broglie-matter-waves/de-broglie-matter-waves-exam-orbit-from-whole-waves";

describe("de-broglie-matter-waves-exam-orbit-from-whole-waves", () => {
  it("computes r", () => {
    expect(solve().r).toBeCloseTo(0.211665, 5);
  });
  it("computes lambda", () => {
    expect(solve().lambda).toBeCloseTo(0.664965, 4);
  });
  it("computes K", () => {
    expect(solve().K).toBeCloseTo(3.4016, 3);
  });
  it("computes E_total", () => {
    expect(solve().E_total).toBeCloseTo(-3.4016, 3);
  });
});
