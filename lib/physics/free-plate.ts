/**
 * Vibration patterns of a square plate with free edges: Chladni's figures.
 *
 * Ritz's method (1909). Each pattern is a short sum of products u_m(x)·u_n(y),
 * where u_m is the m-th vibration of a bar with free ends. The weights below
 * were computed with bar functions up to m = 9 and Poisson's ratio 0.3, and
 * terms under 1% were dropped. The plate reaches from −1 to 1 in x and in y.
 */

/** Wavenumbers of the free bar on [−1, 1]: tan k = ∓tanh k for even and odd m. */
const BAR_K = [
  0, 0, 2.3650203724, 3.9266023120, 5.4978039190, 7.0685827456, 8.6393798287, 10.2101761228,
  11.7809724510, 13.3517687778,
] as const;

/** Shape of the m-th vibration of a free bar, scaled so that it is 1 at x = 1. */
export function freeBarMode(m: number, x: number): number {
  if (m === 0) return 1;
  if (m === 1) return x;
  const k = BAR_K[m]!;
  return m % 2 === 0
    ? (Math.cos(k * x) / Math.cos(k) + Math.cosh(k * x) / Math.cosh(k)) / 2
    : (Math.sin(k * x) / Math.sin(k) + Math.sinh(k * x) / Math.sinh(k)) / 2;
}

export interface PlateMode {
  /** Frequency number λ = ω a² √(ρh/D), with a the side of the plate. */
  lambda: number;
  /** +1 when the pattern stays the same with x and y exchanged, −1 when it changes sign. */
  symmetry: 1 | -1;
  /** [m, n, weight] with m ≤ n; the partner u_n(x)·u_m(y) is implied. */
  terms: readonly (readonly [number, number, number])[];
}

/** Eight patterns, lowest first. */
export const PLATE_MODES: readonly PlateMode[] = [
  { lambda: 13.476, symmetry: 1, terms: [[1, 1, 1], [1, 3, -0.04]] },
  { lambda: 19.703, symmetry: -1, terms: [[0, 2, 1], [0, 4, 0.018], [2, 4, -0.011]] },
  { lambda: 24.364, symmetry: 1, terms: [[0, 2, 1], [0, 4, -0.018], [2, 2, 0.071]] },
  { lambda: 63.855, symmetry: 1, terms: [[2, 2, 1], [2, 4, -0.074], [0, 4, -0.012], [2, 6, -0.011]] },
  { lambda: 69.668, symmetry: -1, terms: [[1, 3, 1]] },
  {
    lambda: 77.528,
    symmetry: 1,
    terms: [[1, 3, 1], [1, 1, 0.059], [3, 3, -0.163], [1, 5, -0.046], [1, 7, -0.012]],
  },
  {
    lambda: 122.861,
    symmetry: 1,
    terms: [
      [0, 4, 1], [0, 2, 0.017], [2, 2, 0.089], [2, 4, -0.059], [4, 4, 0.08],
      [2, 6, -0.023], [4, 6, 0.015], [0, 6, -0.012],
    ],
  },
  {
    lambda: 169.326,
    symmetry: 1,
    terms: [
      [2, 4, 1], [2, 2, 0.146], [4, 4, -0.244], [2, 6, -0.071], [2, 8, -0.02],
      [4, 6, -0.019], [0, 4, 0.015], [0, 6, -0.013],
    ],
  },
];

/** Displacement of the plate at (x, y), in arbitrary units. */
export function plateShape(mode: PlateMode, x: number, y: number): number {
  let w = 0;
  for (const [m, n, weight] of mode.terms) {
    w += weight * freeBarMode(m, x) * freeBarMode(n, y);
    if (m !== n) w += mode.symmetry * weight * freeBarMode(n, x) * freeBarMode(m, y);
  }
  return w;
}

/** A steel plate 24 cm wide and 1 mm thick, SI units. */
export const STEEL_PLATE = { side: 0.24, thickness: 0.001, young: 200e9, density: 7850, poisson: 0.3 } as const;

/** Frequency of a pattern on the steel plate, Hz. */
export function plateFrequency(lambda: number): number {
  const { side, thickness, young, density, poisson } = STEEL_PLATE;
  const stiffness = thickness * Math.sqrt(young / (12 * density * (1 - poisson * poisson)));
  return (lambda * stiffness) / (2 * Math.PI * side * side);
}

export interface PlateGrid {
  /** Samples per side. */
  size: number;
  /** Displacement, row by row, scaled so that the largest size is 1. */
  values: Float64Array;
}

/** The pattern sampled on a square grid that includes the edges. */
export function samplePlate(mode: PlateMode, size = 101): PlateGrid {
  const at = (i: number) => (2 * i) / (size - 1) - 1;
  const values = new Float64Array(size * size);
  let top = 0;
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const w = plateShape(mode, at(i), at(j));
      values[j * size + i] = w;
      top = Math.max(top, Math.abs(w));
    }
  }
  for (let i = 0; i < values.length; i++) values[i]! /= top;
  return { size, values };
}

/** Displacement at the grid sample nearest to (x, y). */
export function plateAt({ size, values }: PlateGrid, x: number, y: number): number {
  const index = (v: number) => Math.min(size - 1, Math.max(0, Math.round(((v + 1) / 2) * (size - 1))));
  return values[index(y) * size + index(x)]!;
}

export interface PlateAntinode {
  x: number;
  y: number;
  /** Displacement there: positive and negative antinodes move in opposite directions. */
  w: number;
}

/** Places that move more than everything around them, edges and corners included. */
export function plateAntinodes({ size, values }: PlateGrid, least = 0.2): PlateAntinode[] {
  const found: PlateAntinode[] = [];
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const w = values[j * size + i]!;
      const here = Math.abs(w);
      if (here < least) continue;
      let highest = true;
      for (let b = Math.max(0, j - 1); highest && b <= Math.min(size - 1, j + 1); b++) {
        for (let a = Math.max(0, i - 1); a <= Math.min(size - 1, i + 1); a++) {
          if ((a !== i || b !== j) && Math.abs(values[b * size + a]!) >= here) {
            highest = false;
            break;
          }
        }
      }
      if (highest) found.push({ x: (2 * i) / (size - 1) - 1, y: (2 * j) / (size - 1) - 1, w });
    }
  }
  return found;
}

/** Strength of the kicks a grain gets, in half sides per square root of a second. */
const KICK = 1.1;

/**
 * Moves every grain by one random hop whose length grows with the motion of
 * the plate under it. Nothing pulls the grains to the still lines: they stop
 * there because that is where the hops end. `grains` holds x, y pairs;
 * `random` gives numbers from 0 to 1.
 */
export function hopGrains(grains: Float64Array, grid: PlateGrid, dt: number, random: () => number): void {
  const reach = KICK * Math.sqrt(dt);
  for (let g = 0; g < grains.length; g += 2) {
    const hop = reach * Math.abs(plateAt(grid, grains[g]!, grains[g + 1]!));
    const angle = 2 * Math.PI * random();
    grains[g] = bounce(grains[g]! + hop * Math.cos(angle));
    grains[g + 1] = bounce(grains[g + 1]! + hop * Math.sin(angle));
  }
}

/** Keeps a grain on the plate by reflecting it at the edge. */
function bounce(v: number): number {
  return v > 1 ? 2 - v : v < -1 ? -2 - v : v;
}

/** Share of the grains that lie where the plate moves less than a tenth of its largest swing. */
export function shareSettled(grains: Float64Array, grid: PlateGrid): number {
  let still = 0;
  for (let g = 0; g < grains.length; g += 2) {
    if (Math.abs(plateAt(grid, grains[g]!, grains[g + 1]!)) < 0.1) still += 2;
  }
  return still / grains.length;
}
