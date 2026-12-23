import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/quantum/de-broglie-matter-waves/de-broglie-matter-waves-medium-ball-with-an-atomic-wavelength";

describe("de-broglie-matter-waves-medium-ball-with-an-atomic-wavelength", () => {
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(4.569655, 5);
  });
  it("computes t", () => {
    expect(solve().t).toBeCloseTo(69339, -1);
  });
});
