import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/quantum/de-broglie-matter-waves/de-broglie-matter-waves-hard-electron-and-photon-of-one-wavelength";

describe("de-broglie-matter-waves-hard-electron-and-photon-of-one-wavelength", () => {
  it("computes E_photon", () => {
    expect(solve().E_photon).toBeCloseTo(12.3984, 6);
  });
  it("computes K", () => {
    expect(solve().K).toBeCloseTo(150.4113, 3);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(82.43, 3);
  });
});
