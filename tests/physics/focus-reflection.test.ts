import { describe, expect, it } from "vitest";
import {
  distanceToMirror,
  focalState,
  lampFocus,
  largestMiss,
  largestTilt,
  orbitShape,
  rayDirections,
  tracePath,
  type Mirror,
} from "@/lib/physics/focus-reflection";

const COUNT = 24;

describe("rays from a focus", () => {
  it("meet at the other focus of an ellipse after a path of 2a", () => {
    for (const e of [0, 0.2, 0.6, 0.85]) {
      const m: Mirror = { kind: "ellipse", a: 1, e };
      const lamp = lampFocus(m);
      for (const d of rayDirections(m, lamp, COUNT)) {
        const path = tracePath(m, lamp, d, 2);
        expect(path.length).toBe(3);
        expect(path[2]!.x).toBeCloseTo(e, 9);
        expect(path[2]!.y).toBeCloseTo(0, 9);
      }
      expect(largestMiss(m, lamp, rayDirections(m, lamp, COUNT))).toBeLessThan(1e-9);
    }
  });

  it("leave a parabola parallel to its axis, as one straight front", () => {
    for (const f of [0.15, 0.3, 0.6]) {
      const m: Mirror = { kind: "parabola", f, rim: 0.8 };
      const lamp = lampFocus(m);
      const rays = rayDirections(m, lamp, COUNT);
      expect(largestTilt(m, lamp, rays)).toBeLessThan(1e-9);
      for (const d of rays) {
        expect(distanceToMirror(m, lamp, d)).not.toBeNull();
        const end = tracePath(m, lamp, d, 2).at(-1)!;
        expect(end.x).toBeCloseTo(2 - f, 9);
      }
    }
  });

  it("miss when the lamp is off the focus", () => {
    const ellipse: Mirror = { kind: "ellipse", a: 1, e: 0.6 };
    const lamp = { x: lampFocus(ellipse).x + 0.1, y: 0 };
    expect(largestMiss(ellipse, lamp, rayDirections(ellipse, lamp, COUNT))).toBeGreaterThan(0.05);
    const dish: Mirror = { kind: "parabola", f: 0.3, rim: 0.8 };
    const off = { x: 0.4, y: 0 };
    expect(largestTilt(dish, off, rayDirections(dish, off, COUNT))).toBeGreaterThan(0.1);
  });

  it("stays inside the ellipse whatever the lamp does", () => {
    for (const e of [0, 0.5, 0.85]) {
      const m: Mirror = { kind: "ellipse", a: 1, e };
      const lamp = { x: -e + 0.3, y: 0 };
      for (const d of rayDirections(m, lamp, COUNT)) {
        for (const p of tracePath(m, lamp, d, 2)) {
          expect(p.x * p.x + (p.y * p.y) / (1 - e * e)).toBeLessThan(1 + 1e-9);
        }
      }
    }
  });
});

describe("the two foci of an orbit", () => {
  const mercury = { nearest: 46.0, farthest: 69.818, period: 87.969 };
  const mars = { nearest: 206.65, farthest: 249.261, period: 686.98 };
  const halley = { nearest: 86, farthest: 5280, period: 27795 };

  it("gives NASA's sizes and eccentricities", () => {
    expect(orbitShape(mercury).a).toBeCloseTo(57.909, 2);
    expect(orbitShape(mercury).e).toBeCloseTo(0.2056, 3);
    expect(orbitShape(mars).a).toBeCloseTo(227.956, 2);
    expect(orbitShape(mars).e).toBeCloseTo(0.0935, 3);
    expect(orbitShape(halley).e).toBeCloseTo(0.968, 3);
  });

  it("runs from the nearest to the farthest point with a constant sum", () => {
    for (const o of [mercury, mars, halley]) {
      const { a, e } = orbitShape(o);
      expect(focalState(o, 0).fromSun).toBeCloseTo(o.nearest, 6);
      expect(focalState(o, 0.5).fromSun).toBeCloseTo(o.farthest, 6);
      for (let i = 0; i <= 400; i++) {
        const s = focalState(o, i / 400);
        expect(s.fromSun + s.fromEmpty).toBeCloseTo(2 * a, 6);
        expect(Math.hypot(s.x - e, s.y) * a).toBeCloseTo(s.fromSun, 6);
        expect(Math.hypot(s.x + e, s.y) * a).toBeCloseTo(s.fromEmpty, 6);
        // Kepler's equation itself, at the hardest eccentricity too.
        const E = Math.atan2(s.y / Math.sqrt(1 - e * e), s.x);
        expect(Math.sin((E - e * Math.sin(E) - 2 * Math.PI * (i / 400)) / 2)).toBeCloseTo(0, 8);
      }
    }
  });

  it("turns at the rates found by stepping the position", () => {
    const h = 1e-6;
    for (const o of [mercury, mars]) {
      const { e } = orbitShape(o);
      for (const f of [0.05, 0.2, 0.37, 0.5, 0.8]) {
        const s = focalState(o, f);
        const [p, q] = [focalState(o, f - h), focalState(o, f + h)];
        const rate = (focus: number) => {
          const turn =
            Math.atan2(q.y, q.x - focus) - Math.atan2(p.y, p.x - focus);
          return Math.atan2(Math.sin(turn), Math.cos(turn)) / (2 * h) / (2 * Math.PI);
        };
        expect(rate(e)).toBeCloseTo(s.turnSun, 4);
        expect(rate(-e)).toBeCloseTo(s.turnEmpty, 4);
      }
    }
  });

  it("is nearly steady about the empty focus", () => {
    const range = (o: typeof mars, key: "turnSun" | "turnEmpty") => {
      const v = Array.from({ length: 201 }, (_, i) => focalState(o, i / 200)[key]);
      return [Math.min(...v), Math.max(...v)];
    };
    expect(range(mars, "turnEmpty")[1]! - 1).toBeLessThan(0.0045);
    expect(range(mars, "turnSun")[1]).toBeGreaterThan(1.2);
  });
});
