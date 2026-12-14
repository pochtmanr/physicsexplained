import { describe, expect, it } from "vitest";
import {
  apsides,
  conicKind,
  conicPoints,
  conicRadius,
  farthestFromNearest,
  meanSunlight,
  nearestSpeedRatio,
  relativeSpeed,
  relativeSunlight,
  speedContrast,
  sunlightContrast,
  widthRatio,
} from "@/lib/physics/eccentricity";
import { orbitPosition } from "@/lib/physics/kepler";

const EARTH = 0.0167;
const MERCURY = 0.2056;

describe("eccentricity", () => {
  it("names the shape", () => {
    expect([0, 0.0167, 0.968, 1, 1.2].map(conicKind)).toEqual([
      "circle", "ellipse", "ellipse", "parabola", "hyperbola",
    ]);
  });

  it("gives NASA's nearest and farthest distances, in million km", () => {
    for (const [a, e, near, far] of [
      [149.598, EARTH, 147.095, 152.1],
      [57.909, MERCURY, 46.0, 69.818],
      [227.956, 0.0935, 206.65, 249.261],
    ] as const) {
      const { nearest, farthest } = apsides(a, e);
      expect(Math.abs(nearest / near - 1)).toBeLessThan(0.001);
      expect(Math.abs(farthest / far - 1)).toBeLessThan(0.001);
      expect(farthestFromNearest(nearest, e)).toBeCloseTo(farthest, 8);
    }
  });

  it("squeezes the orbit far less than it shifts the Sun", () => {
    expect(1 - widthRatio(EARTH)).toBeCloseTo(0.000139, 6);
    expect(widthRatio(MERCURY)).toBeCloseTo(0.9786, 4);
    expect(widthRatio(0.968)).toBeCloseTo(0.251, 3);
  });

  it("gives NASA's fastest and slowest speeds, in km/s", () => {
    // Circular speed at the mean distance equals 2πa/T for any ellipse.
    const circular = (2 * Math.PI * 57.909e6) / (87.969 * 86400);
    const { nearest, farthest } = apsides(1, MERCURY);
    expect(circular * relativeSpeed(nearest, 1)).toBeCloseTo(58.97, 1);
    expect(circular * relativeSpeed(farthest, 1)).toBeCloseTo(38.86, 1);
    expect(relativeSpeed(nearest, 1) / relativeSpeed(farthest, 1)).toBeCloseTo(speedContrast(MERCURY), 10);
  });

  it("gives about 7% more sunlight at the Earth's nearest point than at its farthest", () => {
    expect(sunlightContrast(EARTH)).toBeCloseTo(1.069, 3);
    const { nearest, farthest } = apsides(1, EARTH);
    expect(relativeSunlight(nearest, 1) / relativeSunlight(farthest, 1)).toBeCloseTo(sunlightContrast(EARTH), 10);
  });

  it("averages sunlight over time to 1/√(1−e²)", () => {
    const n = 4000;
    for (const e of [EARTH, 0.3, 0.5]) {
      let sum = 0;
      for (let i = 0; i < n; i++) sum += relativeSunlight(orbitPosition({ t: i + 0.5, a: 1, e, T: n }).r, 1);
      expect(sum / n).toBeCloseTo(meanSunlight(e), 5);
    }
  });

  it("reaches escape speed at e = 1", () => {
    expect(nearestSpeedRatio(0)).toBe(1);
    expect(nearestSpeedRatio(1)).toBeCloseTo(Math.SQRT2, 12);
    // Same thing from vis-viva on the ellipse with nearest distance 1.
    const e = 0.5;
    const a = 1 / (1 - e);
    expect(relativeSpeed(1, a) / Math.sqrt(a)).toBeCloseTo(nearestSpeedRatio(e), 12);
  });

  it("traces each conic through its nearest point", () => {
    for (const e of [0, 0.5, 0.968, 1, 1.2, 3.36]) {
      const points = conicPoints(e, 1, 12);
      const middle = points[180]!;
      expect(middle.x).toBeCloseTo(1, 10);
      expect(middle.y).toBeCloseTo(0, 10);
      for (const p of points) {
        const r = Math.hypot(p.x, p.y);
        expect(r).toBeLessThan(12.001);
        // Focus and directrix: the distance to the line x = q(1+e)/e times e.
        expect(r).toBeCloseTo(1 + e - e * p.x, 8);
      }
    }
    expect(conicRadius(Math.PI, 1, 1)).toBe(Infinity);
    expect(conicRadius(Math.PI, 2, 1)).toBe(Infinity);
  });
});
