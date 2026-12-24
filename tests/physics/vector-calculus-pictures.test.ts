import { describe, expect, it } from "vitest";
import { EPSILON_0 } from "@/lib/physics/constants";
import {
  GRID_N,
  LAYER,
  boxOutflow,
  circleMean,
  flowDivergence,
  gridFixed,
  landGradient,
  landHeight,
  layerDensity,
  layerField,
  linePotential,
  meanNormalField,
  neighbourMean,
  relaxGrid,
  slopeAlong,
  sphereNormalField,
  workExact,
  workSteps,
} from "@/lib/physics/vector-calculus-pictures";

const sum = (a: readonly number[]) => a.reduce((s, v) => s + v, 0);

describe("charge off the centre of a sphere", () => {
  it("has a mean outward field of q/(4πε₀R²) wherever the charge is inside", () => {
    for (const d of [0, 0.3, 0.6]) {
      expect(meanNormalField(1e-9, 1, d) * 4 * Math.PI).toBeCloseTo(1e-9 / EPSILON_0, 2);
    }
    expect(meanNormalField(1e-9, 1, 0)).toBeCloseTo(8.988, 3);
  });
  it("has a mean of zero when the charge is outside", () => {
    for (const d of [1.5, 2, 3]) expect(meanNormalField(1e-9, 1, d)).toBeCloseTo(0, 4);
  });
  it("is the inverse square on the axis and changes sign at cos θ = R/d", () => {
    expect(sphereNormalField(1e-9, 1, 0.6, 1)).toBeCloseTo(8.988 / 0.16, 1);
    expect(sphereNormalField(1e-9, 1, 0.6, -1)).toBeCloseTo(8.988 / 2.56, 2);
    expect(sphereNormalField(1e-9, 1, 2, 0.5)).toBeCloseTo(0, 12);
    expect(sphereNormalField(1e-9, 1, 2, 1)).toBeCloseTo(-8.988, 2);
  });
});

describe("landscape", () => {
  it("has the gradient of its own height", () => {
    const e = 1e-3;
    for (const p of [{ x: 0, y: 0 }, { x: -300, y: 120 }, { x: 200, y: 50 }]) {
      const g = landGradient(p);
      expect(g.x).toBeCloseTo((landHeight({ x: p.x + e, y: p.y }) - landHeight({ x: p.x - e, y: p.y })) / (2 * e), 6);
      expect(g.y).toBeCloseTo((landHeight({ x: p.x, y: p.y + e }) - landHeight({ x: p.x, y: p.y - e })) / (2 * e), 6);
    }
  });
  it("is steepest along the gradient and level across it", () => {
    const g = landGradient({ x: 0, y: 0 });
    const a = Math.atan2(g.y, g.x);
    expect(slopeAlong(g, a)).toBeCloseTo(Math.hypot(g.x, g.y), 12);
    expect(slopeAlong(g, a + Math.PI / 2)).toBeCloseTo(0, 12);
    expect(slopeAlong(g, a + Math.PI / 3)).toBeCloseTo(Math.hypot(g.x, g.y) / 2, 12);
  });
});

describe("work along a path", () => {
  it("is 8 J in the uniform force on every path, with any number of steps", () => {
    for (const path of ["straight", "over", "under"] as const) {
      for (const n of [3, 12, 60]) expect(workSteps("uniform", path, n).at(-1)!.total).toBeCloseTo(8, 10);
      expect(workExact("uniform", path)).toBe(8);
    }
  });
  it("depends on the path in the whirl and closes in on ±4π", () => {
    expect(workSteps("whirl", "straight", 12).at(-1)!.total).toBeCloseTo(0, 12);
    expect(workSteps("whirl", "under", 4).at(-1)!.total).toBeCloseTo(16 * Math.sin(Math.PI / 4), 10);
    expect(workSteps("whirl", "over", 400).at(-1)!.total).toBeCloseTo(workExact("whirl", "over"), 3);
    expect(workExact("whirl", "under")).toBeCloseTo(4 * Math.PI, 12);
  });
});

describe("flow through a box", () => {
  it("nets the divergence times the area", () => {
    expect(sum(boxOutflow("cloud", { x: 0.2, y: -0.1 }, 0.5))).toBeCloseTo(0.25, 6);
    expect(sum(boxOutflow("cloud", { x: 1.8, y: 0.6 }, 0.8))).toBeCloseTo(0, 5);
    // A box round the whole cloud catches all of it: πR² times the rate.
    expect(sum(boxOutflow("cloud", { x: 0, y: 0 }, 2.4))).toBeCloseTo(Math.PI, 4);
    expect(sum(boxOutflow("stream", { x: 1, y: 0.4 }, 0.6))).toBeCloseTo(0, 12);
    expect(sum(boxOutflow("whirl", { x: 1, y: 0.4 }, 0.6))).toBeCloseTo(0, 12);
    expect(flowDivergence("cloud", { x: 0.5, y: 0 })).toBe(1);
    expect(flowDivergence("cloud", { x: 1.5, y: 0 })).toBe(0);
  });
});

describe("two layers of charge", () => {
  it("has a slope of ρ/ε₀ and ±σ/2ε₀ outside", () => {
    const [a, b] = [1e-6, -0.5e-6];
    const e = 1e-6;
    for (const x of [-0.02, -0.005, 0.004, 0.015]) {
      const slope = (layerField(x + e, a, b) - layerField(x - e, a, b)) / (2 * e);
      expect(slope).toBeCloseTo(layerDensity(x, a, b) / EPSILON_0, 1);
    }
    const sigma = (a + b) * LAYER;
    expect(layerField(0.02, a, b)).toBeCloseTo(sigma / (2 * EPSILON_0), 6);
    expect(layerField(-0.02, a, b)).toBeCloseTo(-sigma / (2 * EPSILON_0), 6);
  });
  it("shuts the field in when the layers are equal and opposite", () => {
    expect(layerField(0.02, 1e-6, -1e-6)).toBeCloseTo(0, 9);
    expect(layerField(0, 1e-6, -1e-6)).toBeCloseTo(1129.4, 1);
  });
});

describe("relaxation", () => {
  const centre = (GRID_N * GRID_N - 1) / 2;
  it("settles where every free point is the mean of its neighbours", () => {
    for (const setup of ["side", "core"] as const) {
      const v = relaxGrid(setup, 800).at(-1)!;
      gridFixed(setup).forEach((f, k) => {
        if (f === null) expect(v[k]).toBeCloseTo(neighbourMean(v, k), 9);
        else expect(v[k]).toBe(f);
      });
    }
  });
  it("gives 25 V in the middle of a square with one side at 100 V", () => {
    // Four copies turned by 90° add up to a square at 100 V throughout.
    expect(relaxGrid("side", 800).at(-1)![centre]).toBeCloseTo(25, 6);
    expect(relaxGrid("side", 1)[1][GRID_N + 1]).toBe(25);
  });
});

describe("mean round a circle", () => {
  const lines = [
    { lambda: 5e-9, x: -1.2, y: 0.5 },
    { lambda: -5e-9, x: 1.2, y: -0.5 },
  ];
  const added = (c: { x: number; y: number }, r: number) => {
    const n = 5000;
    let s = 0;
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * (i + 0.5)) / n;
      s += linePotential(lines, { x: c.x + r * Math.cos(a), y: c.y + r * Math.sin(a) });
    }
    return s / n;
  };
  it("equals the value at the centre with no charge inside, and not otherwise", () => {
    const c = { x: -0.2, y: 0.1 };
    expect(circleMean(lines, c, 0.6)).toBeCloseTo(linePotential(lines, c), 9);
    expect(added(c, 0.6)).toBeCloseTo(circleMean(lines, c, 0.6), 6);
    const near = { x: -1, y: 0.5 };
    expect(added(near, 0.6)).toBeCloseTo(circleMean(lines, near, 0.6), 4);
    expect(circleMean(lines, near, 0.6)).toBeLessThan(linePotential(lines, near) - 50);
  });
});
