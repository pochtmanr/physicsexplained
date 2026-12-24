import { describe, expect, it } from "vitest";
import { quadraticDrag, stokesDrag, dragCrossoverVelocity, sampleDragRegimes } from "@/lib/physics/friction";
import { fallSpeedSquareLaw } from "@/lib/physics/terminal-fall";
import {
  FRICTION_PAIRS,
  frictionAgainstPush,
  pushedBlockAt,
  slipTime,
  sphereCrossoverReynolds,
  terminalSpeedQuadratic,
  timeToSlide,
} from "@/lib/physics/static-kinetic";

const wood = { mass: 10, ...FRICTION_PAIRS.wood, pushRate: 15 };

describe("a block under a growing push", () => {
  it("matches the push up to the static limit, then drops to the kinetic value", () => {
    // N = 98.0665 N: limit 49.03 N, kinetic 29.42 N.
    expect(frictionAgainstPush(0, 98.0665, 0.5, 0.3)).toBe(0);
    expect(frictionAgainstPush(49, 98.0665, 0.5, 0.3)).toBe(49);
    expect(frictionAgainstPush(49.1, 98.0665, 0.5, 0.3)).toBeCloseTo(29.42, 2);
    expect(slipTime(wood)).toBeCloseTo(3.2689, 3);
  });

  it("does not move before the limit and jumps to (μs − μk)g after it", () => {
    const t = slipTime(wood);
    expect(pushedBlockAt(t - 1e-6, wood)).toMatchObject({ sliding: false, a: 0, v: 0, x: 0 });
    expect(pushedBlockAt(t + 1e-9, wood).a).toBeCloseTo(0.2 * 9.80665, 5);
  });

  it("obeys F − f = ma, and v and x are its integrals", () => {
    const h = 1e-5;
    for (const t of [3.5, 4, 5]) {
      const s = pushedBlockAt(t, wood);
      expect(s.push - s.friction).toBeCloseTo(wood.mass * s.a, 9);
      const [p, q] = [pushedBlockAt(t - h, wood), pushedBlockAt(t + h, wood)];
      expect((q.v - p.v) / (2 * h)).toBeCloseTo(s.a, 5);
      expect((q.x - p.x) / (2 * h)).toBeCloseTo(s.v, 5);
    }
  });

  it("finds the time to slide a distance, also when the two coefficients are equal", () => {
    for (const pair of Object.values(FRICTION_PAIRS)) {
      for (const mass of [2, 10]) {
        const setup = { mass, ...pair, pushRate: 15 };
        const t = timeToSlide(3, setup);
        expect(pushedBlockAt(t, setup).x).toBeCloseTo(3, 6);
        // The figure's axis runs to 120 N.
        expect(15 * t).toBeLessThan(120);
      }
    }
  });
});

describe("drag on a sphere", () => {
  it("has equal Stokes and quadratic terms at Re = 24/C_d for any size and fluid", () => {
    expect(sphereCrossoverReynolds(0.45)).toBeCloseTo(53.3, 1);
    for (const [r, rho, eta] of [[0.009, 900, 0.3], [1e-5, 1.204, 1.81e-5]]) {
      const b = stokesDrag(1, r, eta);
      const k = quadraticDrag(1, rho, 0.45, Math.PI * r * r);
      const v = dragCrossoverVelocity(b, k);
      expect((rho * v * 2 * r) / eta).toBeCloseTo(sphereCrossoverReynolds(0.45), 6);
    }
  });

  it("gives the starting coefficients of the figure for an 18 mm marble in heavy oil", () => {
    expect(stokesDrag(1, 0.009, 0.3)).toBeCloseTo(0.05, 2);
    expect(quadraticDrag(1, 900, 0.45, Math.PI * 0.009 ** 2)).toBeCloseTo(0.05, 2);
  });

  it("adds the two terms: at the crossover the total is twice either", () => {
    for (const s of sampleDragRegimes({ linearCoefficient: 0.05, quadraticCoefficient: 0.05, vMin: 0.01, vMax: 100, samples: 9 })) {
      expect(s.total).toBeCloseTo(0.05 * s.v + 0.05 * s.v ** 2, 9);
      expect(s.total).toBeGreaterThan(Math.max(s.linear, s.quadratic));
    }
  });

  it("reaches the terminal speed where k·v² = mg, at 76% after v_t/g", () => {
    const vt = terminalSpeedQuadratic(0.02, 0.002);
    expect(0.002 * vt * vt).toBeCloseTo(0.02 * 9.80665, 9);
    expect(vt).toBeCloseTo(9.903, 3);
    expect(fallSpeedSquareLaw(vt / 9.80665, vt) / vt).toBeCloseTo(0.7616, 4);
  });
});
