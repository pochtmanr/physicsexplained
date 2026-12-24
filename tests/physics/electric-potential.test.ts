import { describe, it, expect } from "vitest";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";
import {
  assemblyEnergy,
  potentialAtPoint,
  potentialDifference,
  potentialSlopeX,
} from "@/lib/physics/electric-potential";
import { K_COULOMB } from "@/lib/physics/constants";

describe("potentialAtPoint", () => {
  it("V at r = 1 m from a 1 C point charge equals K_COULOMB", () => {
    const v = potentialAtPoint(
      [{ q: 1, x: 0, y: 0 }],
      { x: 1, y: 0 },
    );
    expect(v).toBeCloseTo(K_COULOMB, 6);
  });

  it("V is zero on the perpendicular bisector of a symmetric dipole", () => {
    // +q at (-1, 0), −q at (+1, 0). Any point on the y-axis is equidistant
    // from both charges, so the two 1/r terms are equal and opposite.
    const sources = [
      { q: 1e-9, x: -1, y: 0 },
      { q: -1e-9, x: 1, y: 0 },
    ];
    for (const y of [-2, -0.5, 0, 0.5, 2, 7]) {
      const v = potentialAtPoint(sources, { x: 0, y });
      expect(v).toBeCloseTo(0, 12);
    }
  });

  it("falls off as 1/r — half the distance gives twice the potential", () => {
    const source = [{ q: 1e-9, x: 0, y: 0 }];
    const near = potentialAtPoint(source, { x: 0.5, y: 0 });
    const far = potentialAtPoint(source, { x: 1, y: 0 });
    expect(near / far).toBeCloseTo(2, 10);
  });

  it("superposes linearly across multiple sources", () => {
    const a = potentialAtPoint([{ q: 2e-9, x: 0, y: 0 }], { x: 1, y: 0 });
    const b = potentialAtPoint([{ q: 3e-9, x: 0, y: 0 }], { x: 1, y: 0 });
    const sum = potentialAtPoint(
      [
        { q: 2e-9, x: 0, y: 0 },
        { q: 3e-9, x: 0, y: 0 },
      ],
      { x: 1, y: 0 },
    );
    expect(sum).toBeCloseTo(a + b, 12);
  });

  it("returns Infinity at the location of a positive source rather than NaN", () => {
    const v = potentialAtPoint([{ q: 1e-9, x: 0, y: 0 }], { x: 0, y: 0 });
    expect(v).toBe(Infinity);
  });
});

describe("potentialDifference", () => {
  it("matches V(a) − V(b) computed directly", () => {
    const sources = [
      { q: 1e-9, x: -1, y: 0 },
      { q: -1e-9, x: 1, y: 0 },
    ];
    const a = { x: -0.5, y: 0.3 };
    const b = { x: 0.6, y: -0.2 };
    const dv = potentialDifference(sources, a, b);
    const va = potentialAtPoint(sources, a);
    const vb = potentialAtPoint(sources, b);
    expect(dv).toBeCloseTo(va - vb, 12);
  });

  it("is path-independent — V is a function of position, not route", () => {
    // For a single + source at the origin, V(r) = k·q / r.
    // Pick endpoints a = (3, 0) m and b = (0, 4) m.
    // V(a) − V(b) must equal k·q · (1/3 − 1/4) regardless of how the test
    // charge actually walked between them, because V depends only on the
    // endpoint positions.
    const sources = [{ q: 1e-9, x: 0, y: 0 }];
    const a = { x: 3, y: 0 };
    const b = { x: 0, y: 4 };
    const expected = K_COULOMB * 1e-9 * (1 / 3 - 1 / 4);
    expect(potentialDifference(sources, a, b)).toBeCloseTo(expected, 14);
  });

  it("is antisymmetric: V(a)−V(b) = −(V(b)−V(a))", () => {
    const sources = [
      { q: 4e-9, x: 0.1, y: -0.2 },
      { q: -2e-9, x: -0.4, y: 0.5 },
    ];
    const a = { x: 1, y: 1 };
    const b = { x: -1, y: 0.3 };
    const ab = potentialDifference(sources, a, b);
    const ba = potentialDifference(sources, b, a);
    expect(ab).toBeCloseTo(-ba, 12);
  });
});

describe("potentialSlopeX", () => {
  const like = [{ q: 5e-9, x: -0.5, y: 0 }, { q: 5e-9, x: 0.5, y: 0 }];
  const opposite = [{ q: 5e-9, x: -0.5, y: 0 }, { q: -5e-9, x: 0.5, y: 0 }];

  it("is the numerical derivative of V, and minus the field", () => {
    const h = 1e-5;
    for (const sources of [like, opposite, [like[0]]]) {
      for (const p of [{ x: -0.9, y: 0 }, { x: 0.13, y: 0 }, { x: 0.7, y: 0.2 }]) {
        const numeric =
          (potentialAtPoint(sources, { x: p.x + h, y: p.y }) - potentialAtPoint(sources, { x: p.x - h, y: p.y })) / (2 * h);
        expect(potentialSlopeX(sources, p) / numeric).toBeCloseTo(1, 6);
        expect(potentialSlopeX(sources, p)).toBeCloseTo(-electricFieldAtPoint(sources, p).x, 8);
      }
    }
  });

  it("vanishes between like charges where V does not, and the reverse between opposite ones", () => {
    const mid = { x: 0, y: 0 };
    expect(potentialSlopeX(like, mid)).toBeCloseTo(0, 9);
    expect(potentialAtPoint(like, mid)).toBeCloseTo(179.75, 2);
    expect(potentialAtPoint(opposite, mid)).toBeCloseTo(0, 9);
    expect(potentialSlopeX(opposite, mid)).toBeCloseTo(-359.5, 1);
  });
});

describe("assemblyEnergy", () => {
  it("counts each pair once, which equals half the sum of q·V", () => {
    const side = 0.1;
    const triangle = [
      { q: 1e-9, x: 0, y: 0 },
      { q: 1e-9, x: side, y: 0 },
      { q: 1e-9, x: side / 2, y: (side * Math.sqrt(3)) / 2 },
    ];
    const u = assemblyEnergy(triangle);
    expect(u * 1e9).toBeCloseTo(269.6, 1);
    const half = triangle.reduce(
      (sum, c, i) => sum + 0.5 * c.q * potentialAtPoint(triangle.filter((_, j) => j !== i), c),
      0,
    );
    expect(half / u).toBeCloseTo(1, 12);
  });

  it("is negative for opposite charges and zero for one charge alone", () => {
    expect(assemblyEnergy([{ q: 1e-9, x: 0, y: 0 }, { q: -1e-9, x: 1, y: 0 }])).toBeLessThan(0);
    expect(assemblyEnergy([{ q: 1e-9, x: 0, y: 0 }])).toBe(0);
  });
});
