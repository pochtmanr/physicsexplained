/**
 * A minimal 2D square lattice with periodic boundaries — the substrate the Ising
 * scenes run on (FIG.24), and general enough for any later lattice model.
 *
 * Periodic boundaries (a torus) matter more than they look. A finite lattice
 * with hard edges has sites with fewer neighbours, and those edges nucleate
 * order at the wrong temperature and blur the transition. Wrapping the lattice
 * makes every site equivalent, which is the cheapest way to make a small
 * simulation behave like a piece of an infinite system.
 *
 * Sites are indexed row-major: `index = y * width + x`. React-free, typed.
 */

/** A 2D square lattice's geometry, with its neighbour table precomputed. */
export interface Lattice2D {
  width: number;
  height: number;
  /** Number of sites, width × height. */
  size: number;
  /**
   * Flat neighbour table: the four neighbours of site `i` are at
   * `neighbors[4i] … neighbors[4i + 3]`, in the order right, left, down, up.
   * Precomputed because the Monte Carlo inner loop reads it millions of times,
   * and a modulo per lookup is the difference between smooth and stuttering.
   */
  neighbors: Int32Array;
}

/** How many neighbours each site of a square lattice has. */
export const COORDINATION_2D = 4;

/**
 * Build a width × height square lattice with periodic boundaries.
 *
 * @param width sites across (≥ 2)
 * @param height sites down (≥ 2)
 * @throws RangeError for a degenerate lattice — a dimension below 2 would make a
 *   site its own neighbour under wrapping
 */
export function createLattice2D(width: number, height: number): Lattice2D {
  if (!Number.isInteger(width) || !Number.isInteger(height)) {
    throw new RangeError("lattice dimensions must be integers");
  }
  if (width < 2 || height < 2) {
    throw new RangeError("lattice dimensions must be at least 2");
  }

  const size = width * height;
  const neighbors = new Int32Array(size * COORDINATION_2D);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const o = i * COORDINATION_2D;
      neighbors[o] = y * width + ((x + 1) % width); // right
      neighbors[o + 1] = y * width + ((x - 1 + width) % width); // left
      neighbors[o + 2] = ((y + 1) % height) * width + x; // down
      neighbors[o + 3] = ((y - 1 + height) % height) * width + x; // up
    }
  }

  return { width, height, size, neighbors };
}

/**
 * A 1D ring of `length` sites with periodic boundaries — Ising's own case. Each
 * site has two neighbours, stored in the same flat layout but with a stride of
 * 2: `neighbors[2i]` (right) and `neighbors[2i + 1]` (left).
 */
export interface Lattice1D {
  length: number;
  size: number;
  neighbors: Int32Array;
}

/** How many neighbours each site of a chain has. */
export const COORDINATION_1D = 2;

/**
 * Build a periodic 1D chain.
 *
 * @param length sites in the ring (≥ 2)
 * @throws RangeError for a chain shorter than 2 sites
 */
export function createLattice1D(length: number): Lattice1D {
  if (!Number.isInteger(length)) {
    throw new RangeError("chain length must be an integer");
  }
  if (length < 2) throw new RangeError("chain length must be at least 2");

  const neighbors = new Int32Array(length * COORDINATION_1D);
  for (let i = 0; i < length; i++) {
    neighbors[i * 2] = (i + 1) % length;
    neighbors[i * 2 + 1] = (i - 1 + length) % length;
  }
  return { length, size: length, neighbors };
}

/** The (x, y) of a row-major site index. */
export function siteToXY(
  lattice: Lattice2D,
  index: number,
): { x: number; y: number } {
  if (index < 0 || index >= lattice.size) {
    throw new RangeError("site index out of range");
  }
  return { x: index % lattice.width, y: Math.floor(index / lattice.width) };
}

/** The row-major index of an (x, y), wrapping out-of-range coordinates. */
export function xyToSite(lattice: Lattice2D, x: number, y: number): number {
  const wx = ((x % lattice.width) + lattice.width) % lattice.width;
  const wy = ((y % lattice.height) + lattice.height) % lattice.height;
  return wy * lattice.width + wx;
}
