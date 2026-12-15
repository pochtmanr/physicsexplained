import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/the-electric-field/the-electric-field-exam-electron-between-deflection-plates";

describe("the-electric-field-exam-electron-between-deflection-plates", () => {
  it("computes a", () => {
    expect(solve().a * 1e-15).toBeCloseTo(2.6344676180022, 4);
  });

  it("computes t", () => {
    expect(solve().t).toBeCloseTo(2.0, 4);
  });

  it("computes y", () => {
    expect(solve().y).toBeCloseTo(5.26893523600439, 4);
  });
});
