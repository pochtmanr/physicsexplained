/**
 * Cubic crystal lattices (dictionary figure for `crystal-lattice`): which
 * points a cell holds, and how far apart the planes of a family (hkl) lie.
 *
 * Coordinates are in units of the cell edge a; spacings come out in metres.
 */
import { NICKEL_CELL } from "./crystal-figures";
import { cubicPlaneSpacing } from "./electron-diffraction";

export type CubicLattice = "simple" | "body" | "face";
export type Vec3 = readonly [number, number, number];

/** Points that belong to one cell, before repetition. */
export const LATTICE_BASIS: Readonly<Record<CubicLattice, readonly Vec3[]>> = {
  simple: [[0, 0, 0]],
  body: [[0, 0, 0], [0.5, 0.5, 0.5]],
  face: [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]],
};

/** One real metal for each lattice, with its cell edge at room temperature, m. */
export const LATTICE_EXAMPLE: Readonly<Record<CubicLattice, { metal: "polonium" | "iron" | "nickel"; cell: number }>> = {
  simple: { metal: "polonium", cell: 3.352e-10 },
  body: { metal: "iron", cell: 2.8665e-10 },
  face: { metal: "nickel", cell: NICKEL_CELL },
};

/** The plane families offered. */
export const PLANE_FAMILIES = { "100": [1, 0, 0], "110": [1, 1, 0], "111": [1, 1, 1] } as const;
export type PlaneFamily = keyof typeof PLANE_FAMILIES;

/** All lattice points in a block of n × n × n cells, its outer faces included. */
export function latticePoints(lattice: CubicLattice, n: number): Vec3[] {
  const points: Vec3[] = [];
  for (const [x, y, z] of LATTICE_BASIS[lattice])
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= n; j++)
        for (let k = 0; k <= n; k++) {
          const p: Vec3 = [x + i, y + j, z + k];
          if (p.every((c) => c <= n)) points.push(p);
        }
  return points;
}

/** Shortest distance between two lattice points, in cell edges. */
export function neighbourDistance(lattice: CubicLattice): number {
  return { simple: 1, body: Math.sqrt(3) / 2, face: Math.SQRT1_2 }[lattice];
}

/** Number of nearest neighbours of every point, counted. */
export function neighbourCount(lattice: CubicLattice): number {
  const reach = neighbourDistance(lattice);
  return latticePoints(lattice, 4).filter(
    ([x, y, z]) => Math.abs(Math.hypot(x - 2, y - 2, z - 2) - reach) < 1e-9,
  ).length;
}

/** Share of space filled by equal balls that touch their nearest neighbours. */
export function packingFraction(lattice: CubicLattice): number {
  const r = neighbourDistance(lattice) / 2;
  return LATTICE_BASIS[lattice].length * (4 / 3) * Math.PI * r ** 3;
}

/**
 * How many equal steps the family's planes make in one step of h·x + k·y + l·z.
 * 1 when every point has a whole number there; 2 when centring puts points,
 * and so an extra plane, halfway. It is also the lowest order these planes reflect.
 */
export function planesPerStep(lattice: CubicLattice, [h, k, l]: Vec3): 1 | 2 {
  const whole = LATTICE_BASIS[lattice].every(([x, y, z]) => Number.isInteger(h * x + k * y + l * z));
  return whole ? 1 : 2;
}

/** Distance between neighbouring planes of points, m. */
export function latticePlaneSpacing(lattice: CubicLattice, hkl: Vec3, cell: number): number {
  return cubicPlaneSpacing(cell, hkl) / planesPerStep(lattice, hkl);
}

/** Corners, in order, of the slice of the block [0, n]³ by h·x + k·y + l·z = c. */
export function planeInBlock([h, k, l]: Vec3, c: number, n: number): Vec3[] {
  const f = (p: Vec3) => h * p[0] + k * p[1] + l * p[2] - c;
  const corners: Vec3[] = [];
  const add = (p: Vec3) => {
    if (!corners.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1e-9)) corners.push(p);
  };
  for (let axis = 0; axis < 3; axis++)
    for (const s of [0, n])
      for (const t of [0, n]) {
        const at = (v: number): Vec3 => {
          const p = [s, t];
          p.splice(axis, 0, v);
          return [p[0]!, p[1]!, p[2]!];
        };
        const a = f(at(0));
        const b = f(at(n));
        if (Math.abs(a) < 1e-9) add(at(0));
        if (Math.abs(b) < 1e-9) add(at(n));
        if (a * b < 0 && Math.abs(a) >= 1e-9 && Math.abs(b) >= 1e-9) add(at((n * a) / (a - b)));
      }
  if (corners.length < 3) return [];
  // Sort round the centre, seen along the normal.
  const mid = [0, 1, 2].map((i) => corners.reduce((sum, p) => sum + p[i]!, 0) / corners.length);
  const size = Math.hypot(h, k, l);
  const normal = [h / size, k / size, l / size];
  const first = corners[0]!;
  const e1 = [first[0] - mid[0]!, first[1] - mid[1]!, first[2] - mid[2]!];
  const e2 = [
    normal[1]! * e1[2]! - normal[2]! * e1[1]!,
    normal[2]! * e1[0]! - normal[0]! * e1[2]!,
    normal[0]! * e1[1]! - normal[1]! * e1[0]!,
  ];
  const angle = (p: Vec3) => {
    const d = [p[0] - mid[0]!, p[1] - mid[1]!, p[2] - mid[2]!];
    const dot = (e: number[]) => d[0]! * e[0]! + d[1]! * e[1]! + d[2]! * e[2]!;
    return Math.atan2(dot(e2), dot(e1));
  };
  return corners.sort((p, q) => angle(p) - angle(q));
}
