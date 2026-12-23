import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/electron-diffraction/electron-diffraction-exam-identify-the-foil";

describe("electron-diffraction-exam-identify-the-foil", () => {
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(1.33328, 4);
  });
  it("computes lambda", () => {
    expect(solve().lambda).toBeCloseTo(5.35566, 3);
  });
  it("computes d", () => {
    expect(solve().d).toBeCloseTo(0.208704, 5);
  });
  it("computes a", () => {
    expect(solve().a).toBeCloseTo(0.361485, 5);
  });
});
