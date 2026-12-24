import { describe, expect, it } from "vitest";
import { equipotentials, fieldLines, potentialGrid, quota, traceLine, LEVELS_MAX } from "./lines";
import { SCALE, WORLD, field, potential, sourcesOf } from "./physics";
import { PRESETS } from "./presets";
import { electricFieldLabSchema } from "./schema";

const bench = SCALE.bench;
const load = (id: keyof typeof PRESETS) => {
  const state = electricFieldLabSchema.parse(PRESETS[id]);
  const scale = SCALE[state.scale];
  const sources = sourcesOf(state.charges, state.plane, scale.ball);
  return { state, scale, sources, lines: fieldLines(sources, scale) };
};

describe("field lines", () => {
  it("are in proportion to each charge, and end on charges, the plane or far away, in every preset", () => {
    for (const id of Object.keys(PRESETS) as (keyof typeof PRESETS)[]) {
      const { state, scale, lines } = load(id);
      state.charges.forEach((c, i) => {
        const [out, into] = [lines.filter((l) => l.from === i).length, lines.filter((l) => l.to === i).length];
        expect([id, out, into]).toEqual([id, c.q > 0 ? quota(c.q, scale) : 0, c.q < 0 ? quota(c.q, scale) : 0]);
      });
      expect(lines.every((l) => l.end !== "neutral")).toBe(true);
    }
  });

  it("of a dipole all join the two charges, and of a charge over the plane all reach it", () => {
    expect(load("dipole").lines.every((l) => l.from === 0 && l.to === 1)).toBe(true);
    const { lines } = load("plane");
    expect(lines.every((l) => l.end === "plane" && l.points.at(-1)!.y === WORLD.plane)).toBe(true);
    expect(load("one").lines.every((l) => l.end === "far")).toBe(true);
  });

  it("point along the field at every step", () => {
    const { lines, sources } = load("quadrupole");
    for (const { points } of lines) {
      // The first and last pieces are inside the balls.
      for (let i = 3; i + 3 < points.length; i++) {
        const [p, q] = [points[i], points[i + 1]];
        const e = field(sources, (p.x + q.x) / 2, (p.y + q.y) / 2);
        const cos = ((q.x - p.x) * e.x + (q.y - p.y) * e.y) / (Math.hypot(q.x - p.x, q.y - p.y) * Math.hypot(e.x, e.y));
        expect(cos).toBeGreaterThan(0.995);
      }
    }
  });

  it("of a dipole keep q₁cosθ₁ + q₂cosθ₂, the exact equation of the line", () => {
    const { sources } = load("dipole");
    const { points } = traceLine(sources, 0, 1.2);
    const constant = (x: number, y: number) => (x + 3) / Math.hypot(x + 3, y) - (x - 3) / Math.hypot(x - 3, y);
    const inner = points.slice(5, -5);
    const first = constant(inner[0].x, inner[0].y);
    for (const p of inner) expect(constant(p.x, p.y)).toBeCloseTo(first, 3);
  });

  it("start at a negative charge when it is alone, and run towards it", () => {
    const sources = sourcesOf([{ x: 0, y: 0, q: -2 }], false, bench.ball);
    const lines = fieldLines(sources, bench);
    expect(lines).toHaveLength(8);
    for (const { points, to, from } of lines) {
      expect([to, from]).toEqual([0, null]);
      expect(Math.hypot(points[0].x, points[0].y)).toBeGreaterThan(Math.hypot(points.at(-1)!.x, points.at(-1)!.y));
    }
  });

  it("fill up a stronger charge from far away", () => {
    const sources = sourcesOf([{ x: -3, y: 0, q: 4 }, { x: 3, y: 0, q: -1 }], false, bench.ball);
    const lines = fieldLines(sources, bench);
    expect(lines.filter((l) => l.from === 0)).toHaveLength(16);
    // On the flat cut the weak charge may take a little more than its four.
    const taken = lines.filter((l) => l.to === 1).length;
    expect(taken).toBeGreaterThanOrEqual(4);
    expect(taken).toBeLessThanOrEqual(6);
  });
});

describe("equipotentials", () => {
  const view = { x0: -11, x1: 11, y0: -8, y1: 8 };
  it("lie on their levels, at whole steps", () => {
    for (const id of ["dipole", "quadrupole", "plates", "plane"] as const) {
      const { sources } = load(id);
      const step = 200 / bench.volts;
      const levels = equipotentials(sources, potentialGrid(sources, view), step);
      expect(levels.length).toBeGreaterThan(5);
      for (const { n, segments } of levels) {
        expect(Number.isInteger(n) && Math.abs(n) <= LEVELS_MAX).toBe(true);
        for (let i = 0; i < segments.length; i += 2) {
          if (sources.plane !== null && segments[i + 1] <= sources.plane + 1e-9) continue;
          expect(Math.abs(potential(sources, segments[i], segments[i + 1]) - n * step)).toBeLessThan(0.02 * step);
        }
      }
    }
  });
  it("of one charge are circles of radius kq/V", () => {
    const { sources } = load("one");
    const levels = equipotentials(sources, potentialGrid(sources, view), 200 / bench.volts);
    // 3 nC: 800 V at 3.37 cm.
    const ring = levels.find((l) => l.n === 4)!.segments;
    for (let i = 0; i < ring.length; i += 2) expect(Math.hypot(ring[i], ring[i + 1])).toBeCloseTo(3.37, 2);
  });
  it("of a dipole have a straight line at zero volts", () => {
    const { sources } = load("dipole");
    const zero = equipotentials(sources, potentialGrid(sources, view), 200 / bench.volts).find((l) => l.n === 0)!.segments;
    for (let i = 0; i < zero.length; i += 2) expect(zero[i]).toBeCloseTo(0, 3);
  });
  it("of nothing are absent", () => {
    const none = sourcesOf([], false, bench.ball);
    expect(fieldLines(none, bench)).toEqual([]);
    expect(equipotentials(none, potentialGrid(none, view), 0.2)).toEqual([]);
  });
});

describe("joined equipotentials", () => {
  it("runs through every piece once, with no gap inside a curve", () => {
    const s = sourcesOf([{ x: -3, y: 0.3, q: 3 }, { x: 3, y: 0, q: -3 }], false, 0.15);
    const box = { x0: -10, x1: 10, y0: -7.5, y1: 7.5 };
    const levels = equipotentials(s, potentialGrid(s, box), 0.2);
    expect(levels.some((l) => l.n < 0)).toBe(true);
    for (const { segments, curves } of levels) {
      const pieces = curves.reduce((sum, c) => sum + c.length / 2 - 1, 0);
      expect(pieces).toBe(segments.length / 4);
      expect(curves.length).toBeLessThan(8);
      for (const c of curves) {
        // No step is longer than the diagonal of a cell.
        for (let i = 2; i < c.length; i += 2) expect(Math.hypot(c[i] - c[i - 2], c[i + 1] - c[i - 1])).toBeLessThan(0.2 * Math.SQRT2 + 1e-6);
      }
    }
  });
});
