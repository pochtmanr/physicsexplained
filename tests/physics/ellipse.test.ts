import { describe, expect, it } from "vitest";
import {
  coneCut,
  ellipseArea,
  ellipsePerimeter,
  pencilPoint,
  perimeterFromMeanRadius,
  perimeterRamanujan,
  plateTilt,
  stringSemiMinor,
} from "@/lib/physics/ellipse";

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Length of the outline added up from short straight pieces. */
function measured(a: number, b: number, n = 200_000) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const p = (2 * Math.PI * i) / n;
    const q = (2 * Math.PI * (i + 1)) / n;
    sum += Math.hypot(a * (Math.cos(q) - Math.cos(p)), b * (Math.sin(q) - Math.sin(p)));
  }
  return sum;
}

describe("string construction", () => {
  it("keeps the two pieces adding up to the string", () => {
    for (const c of [0, 2, 5, 9.5]) {
      for (let t = 0; t < 2 * Math.PI; t += 0.3) {
        const p = pencilPoint(t, 10, c);
        expect(p.left + p.right).toBeCloseTo(20, 10);
      }
    }
    const right = pencilPoint(0, 10, 5);
    expect(right).toMatchObject({ x: 10, left: 15, right: 5 });
    const top = pencilPoint(Math.PI / 2, 10, 6);
    expect(top.y).toBeCloseTo(8, 12);
    expect(top.left).toBeCloseTo(10, 12);
  });

  it("gives the height from the pins, and a circle when they meet", () => {
    expect(stringSemiMinor(10, 6)).toBeCloseTo(8, 12);
    expect(stringSemiMinor(10, 0)).toBe(10);
    expect(stringSemiMinor(10, 10)).toBe(0);
  });
});

describe("area and perimeter", () => {
  it("matches the circle and the flat limit", () => {
    expect(ellipseArea(2, 1)).toBeCloseTo(6.283, 3);
    expect(ellipsePerimeter(1, 1)).toBeCloseTo(2 * Math.PI, 12);
    expect(ellipsePerimeter(1, 0)).toBe(4);
    expect(ellipsePerimeter(1, 1e-6)).toBeCloseTo(4, 8);
    expect(ellipsePerimeter(1, 2)).toBeCloseTo(ellipsePerimeter(2, 1), 12);
  });

  it("agrees with the outline measured piece by piece", () => {
    for (const b of [0.1, 0.25, 0.5, 0.9]) {
      expect(ellipsePerimeter(1, b)).toBeCloseTo(measured(1, b), 7);
    }
    expect(ellipsePerimeter(2, 1)).toBeCloseTo(9.68845, 5);
  });

  it("bounds the shortcuts", () => {
    for (const b of [0, 0.1, 0.5, 0.9]) {
      const exact = ellipsePerimeter(1, b);
      expect(perimeterFromMeanRadius(1, b)).toBeLessThan(exact);
      expect(Math.abs(perimeterRamanujan(1, b) / exact - 1)).toBeLessThan(0.0042);
    }
    // Twice as long as wide: the average radius falls 2.7% short.
    expect(perimeterFromMeanRadius(2, 1) / ellipsePerimeter(2, 1)).toBeCloseTo(0.9728, 4);
  });

  it("turns a plate by 60° to halve its height", () => {
    expect(plateTilt(0.5)).toBeCloseTo(60, 10);
    expect(plateTilt(1)).toBe(0);
    expect(plateTilt(0)).toBeCloseTo(90, 10);
  });
});

describe("cut through a cone", () => {
  const half = rad(30);
  it("is a circle when level", () => {
    const cut = coneCut(10, half, 0);
    expect(cut.a).toBeCloseTo(10 * Math.tan(half), 10);
    expect(cut.b).toBeCloseTo(cut.a, 10);
  });

  it("is an ellipse: every point of the cut fits x²/a² + y²/b² = 1", () => {
    for (const deg of [10, 30, 50]) {
      const tilt = rad(deg);
      const cut = coneCut(10, half, tilt);
      expect(cut.b / cut.a).toBeCloseTo(Math.sqrt(1 - cut.e ** 2), 10);
      const mid = (cut.near + cut.far) / 2;
      for (const f of [-0.9, -0.4, 0.2, 0.7]) {
        const s = mid + f * cut.a;
        const radius = (10 + s * Math.sin(tilt)) * Math.tan(half);
        const y2 = radius ** 2 - (s * Math.cos(tilt)) ** 2;
        expect(f ** 2 + y2 / cut.b ** 2).toBeCloseTo(1, 9);
      }
    }
  });

  it("grows without limit as the plane nears the slope of the side", () => {
    expect(coneCut(10, half, rad(59.9)).far).toBeGreaterThan(1000);
    expect(coneCut(10, half, rad(60)).e).toBeCloseTo(1, 12);
  });
});
