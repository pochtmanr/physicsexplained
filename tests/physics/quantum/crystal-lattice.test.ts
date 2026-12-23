import { describe, expect, it } from "vitest";
import {
  LATTICE_BASIS, LATTICE_EXAMPLE, PLANE_FAMILIES, latticePlaneSpacing, latticePoints, neighbourCount,
  neighbourDistance, packingFraction, planeInBlock, planesPerStep, type CubicLattice,
} from "@/lib/physics/quantum/crystal-lattice";
import { FCC_REFLECTIONS } from "@/lib/physics/quantum/electron-diffraction";

const LATTICES: CubicLattice[] = ["simple", "body", "face"];

describe("cubic lattices", () => {
  it("has 1, 2 and 4 points a cell; 6, 8 and 12 neighbours; 52, 68 and 74 % filled", () => {
    expect(LATTICES.map((l) => LATTICE_BASIS[l].length)).toEqual([1, 2, 4]);
    expect(LATTICES.map(neighbourCount)).toEqual([6, 8, 12]);
    expect(LATTICES.map((l) => Math.round(packingFraction(l) * 1000))).toEqual([524, 680, 740]);
  });
  it("counts the points of a block, faces included", () => {
    expect(latticePoints("simple", 2)).toHaveLength(27);
    expect(latticePoints("body", 2)).toHaveLength(27 + 8);
    expect(latticePoints("face", 1)).toHaveLength(8 + 6);
  });
  it("nearest neighbours are as far apart as stated", () => {
    for (const l of LATTICES) {
      const [o, ...rest] = latticePoints(l, 1);
      expect(Math.min(...rest.map((p) => Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2])))).toBeCloseTo(neighbourDistance(l), 9);
    }
  });
});

describe("planes", () => {
  it("nickel (111) planes are 0.203 nm apart, iron (110) 0.203 nm", () => {
    expect(latticePlaneSpacing("face", [1, 1, 1], LATTICE_EXAMPLE.face.cell) * 1e9).toBeCloseTo(0.2032, 4);
    expect(latticePlaneSpacing("body", [1, 1, 0], LATTICE_EXAMPLE.body.cell) * 1e9).toBeCloseTo(0.2027, 4);
  });
  it("centring halves the spacing exactly where the reflection is missing", () => {
    expect(planesPerStep("face", [1, 0, 0])).toBe(2);
    expect(planesPerStep("face", [1, 1, 0])).toBe(2);
    expect(planesPerStep("body", [1, 0, 0])).toBe(2);
    expect(planesPerStep("body", [1, 1, 0])).toBe(1);
    expect(planesPerStep("body", [1, 1, 1])).toBe(2);
    for (const hkl of FCC_REFLECTIONS) expect(planesPerStep("face", hkl)).toBe(1);
  });
  it("matches the spacing counted from the points themselves", () => {
    for (const l of LATTICES)
      for (const hkl of Object.values(PLANE_FAMILIES)) {
        const levels = [...new Set(latticePoints(l, 3).map((p) => Math.round((hkl[0] * p[0] + hkl[1] * p[1] + hkl[2] * p[2]) * 1e6) / 1e6))].sort((a, b) => a - b);
        const gap = Math.min(...levels.slice(1).map((v, i) => v - levels[i]));
        expect(latticePlaneSpacing(l, hkl, 1)).toBeCloseTo(gap / Math.hypot(...hkl), 9);
      }
  });
  it("cuts a block in a square, a rectangle, a triangle and a hexagon", () => {
    expect(planeInBlock([1, 0, 0], 1, 2)).toHaveLength(4);
    expect(planeInBlock([1, 1, 0], 2, 2)).toHaveLength(4);
    expect(planeInBlock([1, 1, 1], 1, 2)).toHaveLength(3);
    const hexagon = planeInBlock([1, 1, 1], 3, 2);
    expect(hexagon).toHaveLength(6);
    hexagon.forEach((p, i) => {
      const q = hexagon[(i + 1) % 6];
      expect(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])).toBeCloseTo(Math.SQRT2, 9);
    });
    expect(planeInBlock([1, 1, 1], 0, 2)).toHaveLength(0);
  });
});
