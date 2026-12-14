/**
 * Light through one slit or two, on a distant screen (Fraunhofer diffraction).
 *
 * Lengths are in millimetres except the wavelength, which is in nanometres.
 * Intensities are in units of what ONE slit gives at the middle of the screen,
 * so two slits peak at 4 and two slits whose light does not interfere at 2.
 */

const NM = 1e-6; // mm

/** (sin x / x)², equal to 1 at 0. */
function sinc2(x: number): number {
  return Math.abs(x) < 1e-9 ? 1 : (Math.sin(x) / x) ** 2;
}

/** Sine of the direction from the slits to a point y on a screen at distance L. */
function sine(y: number, L: number): number {
  return y / Math.hypot(y, L);
}

/** One slit of width a: the pattern that diffraction alone makes. */
export function oneSlit(y: number, a: number, nm: number, L: number): number {
  return sinc2((Math.PI * a * sine(y, L)) / (nm * NM));
}

/** The dashed envelope of the two-slit pattern: four times one slit. */
export function envelope(y: number, a: number, nm: number, L: number): number {
  return 4 * oneSlit(y, a, nm, L);
}

/** Two slits of width a, centres d apart: fringes under the one-slit envelope. */
export function twoSlits(y: number, d: number, a: number, nm: number, L: number): number {
  return envelope(y, a, nm, L) * Math.cos((Math.PI * d * sine(y, L)) / (nm * NM)) ** 2;
}

/** Two slits when something records which one was passed: the two patterns add. */
export function twoSlitsPathKnown(y: number, a: number, nm: number, L: number): number {
  return 2 * oneSlit(y, a, nm, L);
}

/** Distance in mm between neighbouring bright fringes near the middle, λL/d. */
export function fringeSpacing(d: number, nm: number, L: number): number {
  return (nm * NM * L) / d;
}

/** Distance in mm from the middle to the first dark band of one slit, λL/a. */
export function bandHalfWidth(a: number, nm: number, L: number): number {
  return (nm * NM * L) / a;
}

/**
 * Bright fringes inside the central band of the envelope: the orders m with
 * |m| < d/a. Where d/a is whole, the fringe of that order is missing, because
 * it falls on the dark edge of the band.
 */
export function brightFringes(d: number, a: number): number {
  return 2 * Math.ceil(d / a - 1e-9) - 1;
}

// ---- One photon at a time ----

/** Photons in a full run, and how long the run lasts in seconds. */
export const PHOTONS = 10_000;
export const RUN_SECONDS = 16;
/** Sets how slowly the run starts: about this many land in the first 1.4 s. */
const SLOW_START = 4;

/**
 * Photons that have landed by time t. The film speeds up as it runs, so that
 * the first dots can be seen one by one and the last thousands still arrive.
 */
export function photonsLanded(t: number): number {
  const growth = Math.log(PHOTONS / SLOW_START + 1) / RUN_SECONDS;
  const n = SLOW_START * (Math.exp(growth * t) - 1);
  return Math.min(PHOTONS, Math.floor(n + 1e-6));
}

/** Small seeded generator (mulberry32), so every run shows the same photons. */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let z = s;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Landing points in mm for photons whose chances follow `intensity` on a
 * screen from −half to half. `draws` are uniform numbers from 0 to 1; each is
 * carried to the place where that share of the light lies below it.
 */
export function landingPoints(
  draws: ArrayLike<number>,
  intensity: (y: number) => number,
  half: number,
): Float32Array {
  const cells = 2000;
  const step = (2 * half) / cells;
  const below = new Float64Array(cells + 1);
  for (let i = 0; i < cells; i++) {
    below[i + 1] = below[i] + intensity(-half + (i + 0.5) * step);
  }
  const total = below[cells];
  const out = new Float32Array(draws.length);
  for (let k = 0; k < draws.length; k++) {
    const target = draws[k] * total;
    let lo = 0;
    let hi = cells - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (below[mid + 1] <= target) lo = mid + 1;
      else hi = mid;
    }
    const inside = (target - below[lo]) / (below[lo + 1] - below[lo] || 1);
    out[k] = -half + (lo + inside) * step;
  }
  return out;
}

/** Share of the light on the screen that falls in each of `bins` equal bins. */
export function binShares(intensity: (y: number) => number, half: number, bins: number): number[] {
  const fine = 8;
  const step = (2 * half) / (bins * fine);
  const shares = Array.from({ length: bins }, (_, b) => {
    let sum = 0;
    for (let i = 0; i < fine; i++) sum += intensity(-half + (b * fine + i + 0.5) * step);
    return sum;
  });
  const total = shares.reduce((a, b) => a + b, 0);
  return shares.map((s) => s / total);
}
