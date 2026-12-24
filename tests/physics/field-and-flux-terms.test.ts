import { describe, expect, it } from "vitest";
import * as F from "@/lib/physics/field-and-flux-terms";
import { pointChargeField, electricFieldAtPoint } from "@/lib/physics/electric-field";
import { fieldFromLineSymmetry, fieldFromPlaneSymmetry, fluxThroughFlatSurface } from "@/lib/physics/gauss";
import { electricDipoleTorque } from "@/lib/physics/electric-dipole";
import { K_COULOMB } from "@/lib/physics/constants";

const rad = (d: number) => (d * Math.PI) / 180;

describe("falloff", () => {
  it("starts equal, then falls as 1/r², 1/r and not at all", () => {
    const at = (r: number) => [
      pointChargeField(F.FALLOFF_CHARGE, r),
      fieldFromLineSymmetry(F.FALLOFF_LAMBDA, r),
      fieldFromPlaneSymmetry(F.FALLOFF_SIGMA),
    ];
    at(0.1).forEach((e) => expect(e).toBeCloseTo(1000, 6));
    const [p, l, s] = at(0.5);
    expect(p).toBeCloseTo(40, 6);
    expect(l).toBeCloseTo(200, 6);
    expect(s).toBeCloseTo(1000, 6);
  });
});

describe("two charges", () => {
  it("has no field at the neutral point", () => {
    for (const [a, b] of [[2, 1], [2, -1], [2, 2], [2, -4]]) {
      const x = F.neutralPoint(a, b, 2)!;
      const e = electricFieldAtPoint(F.chargePair(a, b, 2), { x, y: 0 });
      expect(Math.abs(e.x) / K_COULOMB, `${a} ${b}`).toBeLessThan(1e-9);
    }
    expect(F.neutralPoint(2, -2, 2)).toBeNull();
    expect(F.neutralPoint(2, 0, 2)).toBeNull();
    expect(F.neutralPoint(2, 2, 2)).toBeCloseTo(0, 12);
  });

  it("draws lines in proportion to the charge and keeps the flux constant along each", () => {
    const opts = { unit: 1, perUnit: 4, start: 0.03, reach: 24, step: 0.02 };
    for (const [q2, joined, away] of [[-2, 8, 0], [-1, 4, 4], [-4, 8, 8], [1, 0, 12], [2, 0, 16], [0, 0, 8]]) {
      const pair = F.chargePair(2, q2, 2);
      const lines = F.pairFieldLines(pair, opts);
      expect(lines.filter((l) => l.joins).length, `joined ${q2}`).toBe(joined);
      expect(lines.filter((l) => !l.joins).length, `away ${q2}`).toBe(away);
      for (const l of lines) {
        const a = F.pairFluxFunction(pair, l.points[5]);
        const b = F.pairFluxFunction(pair, l.points[Math.floor(l.points.length * 0.8)]);
        expect(Math.abs(a - b)).toBeLessThan(0.02);
      }
    }
  });
});

describe("density of lines", () => {
  it("falls as 1/r on a page and 1/r² in space", () => {
    expect(F.linesPerLength(24, 1) / F.linesPerLength(24, 3)).toBeCloseTo(3, 10);
    expect(F.linesPerArea(24, 1) / F.linesPerArea(24, 3)).toBeCloseTo(9, 10);
  });
  it("spreads directions evenly", () => {
    const d = F.evenDirections(200);
    d.forEach((v) => expect(Math.hypot(...v)).toBeCloseTo(1, 10));
    [0, 1, 2].forEach((i) => expect(Math.abs(d.reduce((s, v) => s + v[i], 0)) / 200).toBeLessThan(0.01));
  });
});

describe("released bead", () => {
  it("conserves energy in a vacuum", () => {
    const V = (p: { x: number; y: number }) =>
      F.RELEASE.pair.reduce((s, c) => s + (K_COULOMB * c.q) / Math.hypot(p.x - c.x, p.y - c.y), 0);
    const path = F.releasedPath(rad(90), 0);
    const end = path[path.length - 1];
    const kinetic = 0.5 * F.RELEASE.m * (end.vx ** 2 + end.vy ** 2);
    expect(kinetic / (F.RELEASE.q * (V(path[0]) - V(end)))).toBeCloseTo(1, 3);
  });
  it("leaves a curved line in a vacuum and keeps to it in thick oil", () => {
    for (const deg of [60, 80]) {
      const line = F.releaseLine(rad(deg));
      const worst = (drag: number) =>
        Math.max(...F.releasedPath(rad(deg), drag).filter((_, i) => i % 10 === 0).map((p) => F.distanceToLine(p, line)));
      expect(worst(0)).toBeGreaterThan(0.01);
      expect(worst(F.RELEASE.oilDrag)).toBeLessThan(0.001);
    }
  });
  it("stays on the straight line between the charges", () => {
    const path = F.releasedPath(0, 0);
    expect(Math.max(...path.map((p) => Math.abs(p.y)))).toBeLessThan(1e-12);
  });
});

describe("dipoles", () => {
  it("gives water its moment and a straight molecule none", () => {
    expect(F.bentMoment(F.WATER_BOND_D, F.WATER_ANGLE)).toBeCloseTo(1.855, 10);
    expect(F.WATER_BOND_D).toBeCloseTo(1.515, 3);
    expect(F.bentMoment(F.WATER_BOND_D, 180)).toBeCloseTo(0, 12);
  });
  it("turns hardest across the field and rests along it", () => {
    const p = F.WATER_MOMENT_D * F.DEBYE;
    expect(p).toBeCloseTo(6.188e-30, 33);
    expect(electricDipoleTorque(p, 1e7, rad(90))).toBeCloseTo(6.188e-23, 26);
    expect(F.dipoleEnergyInField(p, 1e7, 0)).toBeCloseTo(-6.188e-23, 26);
    expect(F.alignmentRatio(p, 1e7, 298.15)).toBeCloseTo(0.01503, 4);
  });
});

describe("charge density", () => {
  it("adds up to the whole charge however it is spread", () => {
    for (const s of [0, 0.5, 1]) {
      expect(F.rodChargeUpTo(1, s) / 20e-9).toBeCloseTo(1, 12);
      const n = 2000;
      let sum = 0;
      for (let i = 0; i < n; i++) sum += F.rodDensity(0.2 + (0.3 * (i + 0.5)) / n, s) * (0.3 / n);
      expect(sum / (F.rodChargeUpTo(0.5, s) - F.rodChargeUpTo(0.2, s))).toBeCloseTo(1, 6);
    }
    expect(F.rodDensity(0, 1) / 20e-9).toBeCloseTo(2, 12);
    expect(F.rodDensity(0.5, 1) / 20e-9).toBeCloseTo(0.5, 12);
    expect(F.rodMarks(4, 0)).toEqual([0.125, 0.375, 0.625, 0.875].map((v) => expect.closeTo(v, 9)));
  });
  it("is grainy in a small square and settles in a large one", () => {
    expect(F.SHEET_ELECTRONS).toBe(9986);
    const e = F.sheetElectrons(1);
    expect(F.electronsInside(e, 40)).toBe(9986);
    expect(F.averageSigma(9986, 40)).toBeCloseTo(1e-6, 9);
    expect(Math.abs(F.averageSigma(F.electronsInside(e, 20), 20) / 1e-6 - 1)).toBeLessThan(0.08);
  });
});

describe("flux through a hoop", () => {
  it("follows the cosine", () => {
    expect(fluxThroughFlatSurface(0.5, 0.2, 0)).toBeCloseTo(0.1, 12);
    expect(fluxThroughFlatSurface(100, 0.2, rad(60))).toBeCloseTo(10, 10);
    expect(fluxThroughFlatSurface(5e-5, 0.2, rad(180))).toBeCloseTo(-1e-5, 12);
    expect(F.crossesHoop(0.1, 0, 0.25, 0)).toBe(true);
    expect(F.crossesHoop(0.2, 0, 0.25, rad(60))).toBe(false);
    expect(F.crossesHoop(0, 0, 0.25, rad(90))).toBe(false);
  });
});
