import { describe, expect, it } from "vitest";
import { orbitPosition } from "@/lib/physics/kepler";
import {
  AU_M,
  GM_SUN,
  energyPerKilogram,
  farthest,
  nearest,
  periodYears,
  shareBeyondAxis,
  speedAt,
  timeAverage,
} from "@/lib/physics/semi-major-axis";

/** Distances at the middle of n equal steps of time in one period. */
const sampled = (a: number, e: number, n = 20000) =>
  Array.from({ length: n }, (_, i) => orbitPosition({ t: (i + 0.5) / n, a, e, T: 1 }).r);

describe("semi-major axis", () => {
  it("gives the periods JPL lists, for planets and for Halley's comet", () => {
    for (const [a, years] of [
      [0.38709927, 0.2408467],
      [0.72333566, 0.61519726],
      [1.00000261, 1.0000174],
      [1.52371034, 1.8808476],
      [5.202887, 11.862615],
      [9.53667594, 29.447498],
      [19.18916464, 84.016846],
      [30.06992276, 164.79132],
      [17.9, 27700 / 365.25],
    ]) {
      expect(Math.abs(periodYears(a!) / years! - 1)).toBeLessThan(0.002);
    }
  });

  it("multiplies the period by 8 for four times the axis", () => {
    expect(periodYears(4) / periodYears(1)).toBeCloseTo(8, 10);
    expect(periodYears(1, 4) / periodYears(1)).toBeCloseTo(0.5, 10);
    expect(periodYears(10)).toBeCloseTo(31.62, 2);
  });

  it("has the same energy at every point and for every eccentricity", () => {
    expect(energyPerKilogram(1) / 1e6).toBeCloseTo(-443.6, 1);
    for (const e of [0, 0.4, 0.7]) {
      for (const t of [0, 0.13, 0.5]) {
        const { r } = orbitPosition({ t, a: 1.3, e, T: 1 });
        const total = speedAt(r, 1.3) ** 2 / 2 - GM_SUN / (r * AU_M);
        expect(total / energyPerKilogram(1.3)).toBeCloseTo(1, 9);
      }
    }
    // The Earth's mean speed, 29.78 km/s.
    expect(speedAt(1, 1) / 1000).toBeCloseTo(29.78, 2);
  });

  it("is the mean of the extremes but not of the distance over time", () => {
    for (const e of [0, 0.2, 0.5, 0.9]) {
      const r = sampled(1, e);
      expect((nearest(1, e) + farthest(1, e)) / 2).toBeCloseTo(1, 12);
      expect(r.reduce((s, x) => s + x, 0) / r.length).toBeCloseTo(timeAverage(1, e), 5);
      if (e > 0) expect(r.filter((x) => x > 1).length / r.length).toBeCloseTo(shareBeyondAxis(e), 3);
    }
  });

  it("brings orbits of one axis back to their start together", () => {
    const T = periodYears(1.4);
    for (const e of [0, 0.4, 0.7]) {
      const start = orbitPosition({ t: 0, a: 1.4, e, T });
      const back = orbitPosition({ t: T, a: 1.4, e, T });
      expect(Math.hypot(back.x - start.x, back.y - start.y)).toBeLessThan(1e-9);
      expect(orbitPosition({ t: T / 2, a: 1.4, e, T }).x).toBeCloseTo(-farthest(1.4, e), 9);
    }
  });
});
