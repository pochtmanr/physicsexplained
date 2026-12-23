import { describe, expect, it } from "vitest";
import {
  MICHELSON_PEASE, MILLIARCSECOND, discCoherence, fringeBrightness, vanishingBaseline,
} from "@/lib/physics/quantum/star-visibility";
import { contrast } from "@/lib/physics/quantum/two-path";

describe("a star as a round disc", () => {
  it("Betelgeuse: 121 inches and 575 nm give the published 0.047 arcsecond", () => {
    const { wavelength, vanishing, diameter } = MICHELSON_PEASE;
    expect((1.22 * wavelength) / vanishing / MILLIARCSECOND).toBeCloseTo(47.1, 1);
    expect(vanishingBaseline(diameter, wavelength)).toBeCloseTo(3.08, 2);
    expect(vanishing).toBeCloseTo(3.07, 2);
  });
  it("a point keeps full fringes; a disc loses them and gets weak ones back, reversed", () => {
    const { wavelength, diameter } = MICHELSON_PEASE;
    const zero = vanishingBaseline(diameter, wavelength);
    expect(discCoherence(0, diameter, wavelength)).toBe(1);
    expect(discCoherence(3, 0, wavelength)).toBe(1);
    expect(Math.abs(discCoherence(zero, diameter, wavelength))).toBeLessThan(1e-9);
    expect(discCoherence(zero * 1.34, diameter, wavelength)).toBeCloseTo(-0.132, 3);
  });
  it("brightest and darkest give the visibility back", () => {
    for (const g of [1, 0.6, -0.13]) {
      const a = fringeBrightness(0, g);
      const b = fringeBrightness(0.5, g);
      expect(contrast(Math.max(a, b), Math.min(a, b))).toBeCloseTo(Math.abs(g), 12);
    }
  });
});
