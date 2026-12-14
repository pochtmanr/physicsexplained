import { describe, expect, it } from "vitest";
import {
  dotsPerUnitSquare,
  doublingFactor,
  idealIlluminance,
  lampIlluminance,
  relativeStrength,
  shortfall,
} from "@/lib/physics/inverse-square";

describe("inverse-square law", () => {
  it("matches NASA's sunlight at the planets", () => {
    // Semi-major axis (AU) and irradiance over Earth's, NASA fact sheets.
    for (const [au, share] of [[0.38709893, 6.674], [0.72333199, 1.911], [1.52366231, 0.431], [5.20336301, 0.037]]) {
      expect(Math.abs(relativeStrength(au!, 2) / share! - 1)).toBeLessThan(0.005);
    }
  });

  it("gives Newton's 1/3600 at the Moon", () => {
    expect(9.81 * relativeStrength(60, 2)).toBeCloseTo(0.002725, 6);
  });

  it("loses the same factor at every doubling", () => {
    for (const power of [1, 2, 3]) {
      for (const r of [1, 1.7, 4]) {
        expect(relativeStrength(r, power) / relativeStrength(2 * r, power)).toBeCloseTo(doublingFactor(power), 10);
      }
    }
    expect([1, 2, 3].map(doublingFactor)).toEqual([2, 4, 8]);
    expect(10 * Math.log10(doublingFactor(2))).toBeCloseTo(6.02, 2);
  });

  it("keeps the number of dots when they spread", () => {
    expect([1, 2, 3, 4].map((d) => dotsPerUnitSquare(144, d))).toEqual([144, 36, 16, 9]);
    for (const d of [1, 1.5, 2.5, 4]) expect(dotsPerUnitSquare(144, d) * d * d).toBeCloseTo(144, 9);
  });
});

describe("real lamp", () => {
  const lamp = (radius: number, hazeLength: number | null = null) => ({ intensity: 100, radius, hazeLength });

  it("agrees with adding up the disc numerically", () => {
    // dE = L cos² θ dA / d², L = I/(πa²), over rings of the disc.
    const a = 0.5;
    const L = 100 / (Math.PI * a * a);
    for (const r of [0.1, 0.5, 2]) {
      let sum = 0;
      const n = 20000;
      for (let i = 0; i < n; i++) {
        const s = ((i + 0.5) / n) * a;
        const d2 = r * r + s * s;
        sum += (L * (r * r / d2) * 2 * Math.PI * s * (a / n)) / d2;
      }
      expect(lampIlluminance(r, lamp(a))).toBeCloseTo(sum, 3);
    }
  });

  it("is 1% short at five lamp widths", () => {
    expect(shortfall(10 * 0.25, lamp(0.25)) * 100).toBeCloseTo(0.99, 2);
  });

  it("levels off close to the lamp and follows 1/r² far away", () => {
    expect(lampIlluminance(0, lamp(0.5))).toBeCloseTo(400, 9);
    expect(shortfall(100, lamp(0.5))).toBeLessThan(1e-4);
    expect(shortfall(3, lamp(0))).toBe(0);
  });

  it("loses 1/e of the rest per haze length", () => {
    expect(lampIlluminance(20, lamp(0, 20)) / idealIlluminance(20, 100)).toBeCloseTo(Math.exp(-1), 12);
  });

  it("gives the numbers quoted in the figure guide", () => {
    const pct = (r: number, w: number, h: number | null) => (shortfall(r, lamp(w / 2, h)) * 100).toFixed(1);
    expect(pct(0.5, 1, null)).toBe("50.0");
    expect(pct(5, 1, null)).toBe("1.0");
    expect(pct(20, 0.1, 20)).toBe("63.2");
    expect(pct(100, 0.1, 20)).toBe("99.3");
  });
});
