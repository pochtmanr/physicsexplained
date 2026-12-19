import { describe, expect, it } from "vitest";
import {
  blackbodyChromaticity,
  blackbodyCss,
  blackbodyRgb,
  cieY,
} from "@/lib/physics/quantum/blackbody-color";

describe("black-body colour", () => {
  it("peaks the luminosity function near 555 nm", () => {
    let best = 0;
    let at = 0;
    for (let nm = 500; nm <= 600; nm++) {
      if (cieY(nm) > best) {
        best = cieY(nm);
        at = nm;
      }
    }
    expect(Math.abs(at - 556)).toBeLessThanOrEqual(3);
    expect(best).toBeCloseTo(1, 1);
  });

  it("puts 2856 K on CIE illuminant A (x 0.4476, y 0.4074)", () => {
    const { x, y } = blackbodyChromaticity(2856);
    expect(Math.abs(x - 0.4476)).toBeLessThan(0.004);
    expect(Math.abs(y - 0.4074)).toBeLessThan(0.004);
  });

  it("puts 6500 K on the Planckian locus near (0.3135, 0.3237)", () => {
    const { x, y } = blackbodyChromaticity(6500);
    expect(Math.abs(x - 0.3135)).toBeLessThan(0.004);
    expect(Math.abs(y - 0.3237)).toBeLessThan(0.004);
  });

  it("runs from deep red through white to blue as T rises", () => {
    const c1500 = blackbodyRgb(1500);
    expect(c1500.r).toBe(255);
    expect(c1500.b).toBeLessThan(40);
    const c6500 = blackbodyRgb(6500);
    expect(Math.min(c6500.r, c6500.g, c6500.b)).toBeGreaterThan(225);
    const c12000 = blackbodyRgb(12000);
    expect(c12000.b).toBe(255);
    expect(c12000.r).toBeLessThan(c12000.b);
  });

  it("writes CSS colours", () => {
    expect(blackbodyCss(3000)).toMatch(/^rgb\(255, \d+, \d+\)$/);
    expect(blackbodyCss(3000, 0.5)).toMatch(/^rgba\(/);
  });
});
