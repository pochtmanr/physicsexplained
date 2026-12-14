/**
 * Fields around closed conductors, in cross-section, and how much of a radio
 * wave leaks through a metal sheet full of holes.
 *
 * The first three parts are two-dimensional: every conductor is a very long
 * tube or bar seen end-on, and a "charge" is a long charged line. Lengths are
 * in units of the radius of the cage, fields in units of the outside field.
 */

const TAU = 2 * Math.PI;

// ---- A round tube in a uniform field along +x ----

/** Share of the final surface charge in place after `time`: 0 at the start, 1 at `duration`. */
export function settledShare(time: number, duration: number, tau: number): number {
  const t = Math.min(Math.max(time, 0), duration);
  return (1 - Math.exp(-t / tau)) / (1 - Math.exp(-duration / tau));
}

/**
 * Field along +x on the line through the middle, when a share `settled` of
 * the final charge has gathered on the wall at |x| = 1.
 */
export function shieldedAxisField(x: number, settled: number): number {
  return Math.abs(x) < 1 ? 1 - settled : 1 + settled / (x * x);
}

/**
 * Surface charge at angle `theta` from +x, in units of ε₀ times the outside
 * field: 2 cos θ when settled. Positive on the side the field points to.
 */
export function shieldedSurfaceCharge(theta: number, settled: number): number {
  return 2 * settled * Math.cos(theta);
}

/** Stream function: constant along a field line, equal steps between lines of equal flux. */
export function shieldedStream(x: number, y: number, settled: number): number {
  const r2 = x * x + y * y;
  return r2 < 1 ? (1 - settled) * y : y * (1 + settled / r2);
}

/**
 * Height y ≥ 0 at which the outside field line `stream` ≥ 0 passes over `x`,
 * or null where that line has already ended on the wall.
 */
export function outsideLineHeight(x: number, stream: number, settled: number): number | null {
  let low = Math.abs(x) < 1 ? Math.sqrt(1 - x * x) : 0;
  const at = (y: number) => {
    const r2 = x * x + y * y;
    return r2 === 0 ? 0 : y * (1 + settled / r2);
  };
  if (at(low) > stream + 1e-12) return null;
  let high = Math.max(low, stream);
  // at(y) ≥ y and rises with y outside the tube, so the answer is in between.
  for (let i = 0; i < 50; i++) {
    const mid = (low + high) / 2;
    if (at(mid) < stream) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

/** Angle from the x axis at which the line `stream` meets the wall, or null if it passes by. */
export function wallAngle(stream: number, settled: number): number | null {
  const s = stream / (1 + settled);
  return Math.abs(s) < 1 ? Math.asin(s) : null;
}

// ---- A charge inside a round tube ----

/**
 * Field line number `index` of `count` from a charge at (offset, 0) inside an
 * earthed or insulated tube, at `share` of the way from the charge (0) to the
 * wall (1). Lines are spaced by equal flux. The map (w + d)/(1 + dw) takes
 * the unit disk to itself and its middle to the charge, so straight spokes
 * become the field lines of the charge and its image.
 */
export function insideLinePoint(
  offset: number,
  index: number,
  count: number,
  share: number,
): { x: number; y: number } {
  const angle = (TAU * (index + 0.5)) / count;
  const wx = share * Math.cos(angle);
  const wy = share * Math.sin(angle);
  const ax = wx + offset;
  const bx = 1 + offset * wx;
  const by = offset * wy;
  const n = bx * bx + by * by;
  return { x: (ax * bx + wy * by) / n, y: (wy * bx - ax * by) / n };
}

/** Charges and outside field for a charge of 1 inside the tube, wherever it sits. */
export function chargeInsideTube(earthed: boolean): { inner: number; outer: number; outsideField: number } {
  const outer = earthed ? 0 : 1;
  return { inner: -1, outer, outsideField: outer };
}

// ---- Charge induced on a conductor of any outline ----

export interface Point {
  x: number;
  y: number;
}

export interface InducedCharge {
  /** Charge per unit length of outline at the middle of each side, outside charge = 1. */
  density: number[];
  /** Length of each side. */
  length: number[];
  /** Middle of each side. */
  middle: Point[];
}

/**
 * Charge that a line charge of +1 at `source` induces on an insulated,
 * neutral conductor with the closed polygon `outline`. Solves for the
 * charges that put every side at one potential with a total of zero.
 */
export function inducedCharge(outline: readonly Point[], source: Point): InducedCharge {
  const n = outline.length;
  const middle: Point[] = [];
  const length: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = outline[i];
    const b = outline[(i + 1) % n];
    middle.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    length.push(Math.hypot(b.x - a.x, b.y - a.y));
  }
  // Unknowns: the charge on each side, then the potential they share.
  const m = Array.from({ length: n + 1 }, (_, i) =>
    Array.from({ length: n + 2 }, (_, j) => {
      if (i === n) return j < n ? 1 : 0;
      if (j === n) return -1;
      if (j === n + 1) return Math.log(Math.hypot(middle[i].x - source.x, middle[i].y - source.y));
      if (i === j) return 1 - Math.log(length[i] / 2);
      return -Math.log(Math.hypot(middle[i].x - middle[j].x, middle[i].y - middle[j].y));
    }),
  );
  const charge = solve(m);
  return { density: length.map((l, i) => charge[i] / l), length, middle };
}

/** Gaussian elimination with pivoting on an augmented matrix, in place. */
function solve(m: number[][]): number[] {
  const n = m.length;
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(m[r][c]) > Math.abs(m[p][c])) p = r;
    [m[c], m[p]] = [m[p], m[c]];
    for (let r = c + 1; r < n; r++) {
      const f = m[r][c] / m[c][c];
      for (let k = c; k <= n; k++) m[r][k] -= f * m[c][k];
    }
  }
  const x = new Array<number>(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = m[r][n];
    for (let k = r + 1; k < n; k++) s -= m[r][k] * x[k];
    x[r] = s / m[r][r];
  }
  return x;
}

// ---- A wave meeting a metal sheet with round holes ----

export interface PerforatedSheet {
  /** Diameter of the holes, and thickness of the sheet, in the unit of the wavelength. */
  hole: number;
  thickness: number;
  /** Share of the sheet that is open, 0 to 1. */
  open: number;
}

/**
 * Wavelengths, as multiples of the hole, that bound where a simple rule
 * holds. Otoshi checked the formula up to a hole of 0.134 wavelengths.
 */
export const LONG_WAVE = 7.5;
export const SHORT_WAVE = 0.01;

/**
 * Power lost on the way through, in dB, for a wave meeting the sheet head-on.
 * T. Y. Otoshi, JPL Technical Report 32-1526 vol. II (1971), equation 2, with
 * the hole spacings written as the open share (his equation 3). Waves far
 * smaller than the hole simply pass through the open part. In between the
 * answer depends on details, and the result is null.
 */
export function sheetLoss(wavelength: number, { hole, thickness, open }: PerforatedSheet): number | null {
  const ratio = wavelength / hole;
  if (ratio <= SHORT_WAVE) return -10 * Math.log10(open);
  if (ratio < LONG_WAVE) return null;
  const susceptance = (3 * ratio) / (4 * open);
  return 10 * Math.log10(1 + (susceptance * susceptance) / 4) + (32 * thickness) / hole;
}

/** Distance between neighbouring holes in a staggered pattern with this open share. */
export function holeSpacing(hole: number, open: number): number {
  return hole * Math.sqrt(Math.PI / (2 * Math.sqrt(3) * open));
}
