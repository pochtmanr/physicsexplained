import { describe, expect, it } from "vitest";
import { stripField, stripLineSeeds, stripsField } from "@/lib/physics/charged-strip";
import { EPSILON_0 } from "@/lib/physics/constants";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";
import { alongPolyline, traceFieldLine, visiblePrefix } from "@/lib/physics/field-lines";

const SIGMA = 1000 * EPSILON_0;
const plates = (gap: number) => [
  { x1: -2, x2: 2, y0: gap / 2, sigma: SIGMA },
  { x1: -2, x2: 2, y0: -gap / 2, sigma: -SIGMA },
];
const size = (gap: number, x: number, y: number) => {
  const e = stripsField(plates(gap), { x, y });
  return Math.hypot(e.x, e.y);
};

describe("charged strips", () => {
  it("give the numbers quoted beside the plates figure", () => {
    // middle: (2/π)·atan(width/gap) of σ/ε₀
    for (const [gap, middle, above] of [[1, 844, 122], [0.4, 937, 55], [2, 705, 199]] as const) {
      expect(size(gap, 0, 0)).toBeCloseTo((2000 / Math.PI) * Math.atan(4 / gap), 8);
      expect(Math.round(size(gap, 0, 0))).toBe(middle);
      expect(Math.round(size(gap, 0, gap / 2 + 0.6))).toBe(above);
    }
  });

  it("tend to σ/2ε₀ close to a wide strip, pointing away from positive charge", () => {
    const e = stripField(plates(1)[0], { x: 0, y: 0.5001 });
    expect(e.y / 500).toBeCloseTo(1, 3);
    expect(stripField(plates(1)[0], { x: 0, y: 0.4999 }).y / -500).toBeCloseTo(1, 3);
  });

  it("send out equal shares of flux, more from the back as the gap opens", () => {
    const back = (gap: number) => {
      const [plus, minus] = plates(gap);
      const seeds = stripLineSeeds(plus, [minus], 20, 0.03);
      expect(seeds).toHaveLength(20);
      // mirror symmetric about the middle
      const xs = seeds.map((s) => s.point.x).sort((a, b) => a - b);
      xs.forEach((x, i) => expect(x).toBeCloseTo(-xs[19 - i], 1));
      return seeds.filter((s) => s.side === 1).length;
    };
    expect(back(0.4)).toBeLessThan(back(1));
    expect(back(1)).toBeLessThan(back(2));
  });
});

describe("traceFieldLine", () => {
  const sources = [{ q: 1e-9, x: -1, y: 0 }, { q: -1e-9, x: 1, y: 0 }];
  const at = (x: number, y: number) => ({ x, y });

  it("keeps the exact invariant of a dipole line and ends on the negative charge", () => {
    // Along a line of ±q, cos θ₊ − cos θ₋ is constant (angles seen from each charge).
    const invariant = (p: { x: number; y: number }) =>
      (p.x + 1) / Math.hypot(p.x + 1, p.y) - (p.x - 1) / Math.hypot(p.x - 1, p.y);
    const line = traceFieldLine((p) => electricFieldAtPoint(sources, p), at(-1, 0.1), 1, {
      step: 0.03, maxSteps: 1500, stop: (p) => Math.hypot(p.x - 1, p.y) < 0.1,
    });
    const end = line[line.length - 1];
    expect(Math.hypot(end.x - 1, end.y)).toBeLessThan(0.1);
    for (const p of line) expect(invariant(p)).toBeCloseTo(invariant(line[0]), 2);
  });

  it("goes against the field with direction −1", () => {
    const line = traceFieldLine(() => at(1, 0), at(0, 0), -1, { step: 0.5, maxSteps: 2, stop: () => false });
    expect(line[line.length - 1].x).toBeCloseTo(-1, 12);
  });
});

describe("polyline helpers", () => {
  const line = [0, 1, 2, 3, 4].map((x) => ({ x, y: 0 }));
  it("finds a point by share of the length", () => {
    expect(alongPolyline(line, 0.5)!.at.x).toBeCloseTo(2, 12);
  });
  it("cuts a line where it leaves the view", () => {
    expect(visiblePrefix(line, 2.5, 1)).toHaveLength(3);
    expect(visiblePrefix(line, 9, 1)).toHaveLength(5);
  });
});
