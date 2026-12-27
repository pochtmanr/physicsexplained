/**
 * Wormhole geometry for the wormhole playground. Pure TS, no React.
 *
 * Units: the throat's radius ρ = 1 and c = 1. A crossable wormhole is
 *   ds² = −dt² + dl² + r(l)²·(dθ² + sin²θ dφ²)
 * with l the distance along the tunnel: l > 0 is our side, l < 0 the other.
 *
 *  - "film": the three-parameter shape of James, von Tunzelmann, Franklin and
 *    Thorne, "Visualizing Interstellar's Wormhole" (arXiv:1502.03809, eq. 5):
 *    a cylinder of length 2a whose ends open out over a width set by M.
 *  - "ellis": r = √(1 + l²), H. G. Ellis and K. A. Bronnikov, 1973.
 *
 * The Einstein–Rosen bridge is not of this form; it lives in bridge.ts.
 */

export type CrossableKind = "film" | "ellis";
export type WormholeKind = CrossableKind | "bridge";

/** Lensing width W per unit of M (eq. 7 of the paper). */
export const WIDTH_PER_M = 1.42953;

export interface Shape {
  kind: CrossableKind;
  /** Half the tunnel's length. Zero for Ellis, which has no tunnel. */
  a: number;
  /** Lensing width W: how gently the tunnel opens out. Unused by Ellis. */
  width: number;
}

export interface Profile {
  r: number;
  /** dr/dl and d²r/dl². */
  r1: number;
  r2: number;
}

export function profile(shape: Shape, l: number): Profile {
  if (shape.kind === "ellis") {
    const r = Math.sqrt(1 + l * l);
    return { r, r1: l / r, r2: 1 / (r * r * r) };
  }
  const s = Math.abs(l) - shape.a;
  const M = shape.width / WIDTH_PER_M;
  if (s < 0) return { r: 1, r1: 0, r2: 0 };
  const x = (2 * s) / (Math.PI * M);
  const at = Math.atan(x);
  return {
    r: 1 + M * (x * at - 0.5 * Math.log1p(x * x)),
    r1: (Math.sign(l) * 2 * at) / Math.PI,
    r2: 4 / (Math.PI * Math.PI * M * (1 + x * x)),
  };
}

export const tunnelHalf = (shape: Shape) => (shape.kind === "ellis" ? 0 : shape.a);

/** The sharpest bend of the shape: r''/r where the tunnel opens. */
export function throatBend(shape: Shape): number {
  return shape.kind === "ellis" ? 1 : 4 / (Math.PI * Math.PI * (shape.width / WIDTH_PER_M));
}

/** Where the marker spheres sit: further out than the camera ever goes. */
export const BUOY_OUT = 9;
/** Furthest the camera goes from the mouth. */
export const CAMERA_OUT = 8;

/* --------------------------------------------------------------- matter */

/**
 * What Einstein's equations ask of the matter, times 8πG/c⁴·ρ²: its energy
 * density, its pressure along the tunnel, and their sum. Ordinary matter keeps
 * the sum at zero or above (the null energy condition).
 */
export function matter(shape: Shape, l: number) {
  const { r, r1, r2 } = profile(shape, l);
  const energy = (1 - r1 * r1 - 2 * r * r2) / (r * r);
  const pressure = (r1 * r1 - 1) / (r * r);
  return { energy, pressure, sum: (-2 * r2) / r };
}

const C = 299_792_458;
const G = 6.6743e-11;
export const EARTH_G = 9.80665;
/** Height of the traveller. */
export const TRAVELLER_M = 2;

/** Pull along the tunnel's axis at the throat, in pascals, for a throat this wide. */
export const throatTensionPa = (radiusM: number) => C ** 4 / (8 * Math.PI * G * radiusM * radiusM);

/**
 * Sideways stretch of a 2 m traveller crossing at speed β, in g. At rest there
 * is none: these shapes have no gravity along the way, only bent space.
 */
export function tideG(shape: Shape, l: number, beta: number, radiusM: number): number {
  const { r, r2 } = profile(shape, l);
  const gamma2 = 1 / (1 - beta * beta);
  return (gamma2 * beta * beta * C * C * (r2 / r) * TRAVELLER_M) / (radiusM * radiusM) / EARTH_G;
}

/** Fastest crossing, in m/s, that keeps the stretch under `limit` g. */
export function safeSpeed(shape: Shape, radiusM: number, limit = 1): number {
  // γ²β² = q, so β = √(q/(1+q)).
  const q = (limit * EARTH_G * radiusM * radiusM) / (C * C * throatBend(shape) * TRAVELLER_M);
  return C * Math.sqrt(q / (1 + q));
}

export const LIGHT_MS = C;

/* ------------------------------------------------------------ the drawing */

export interface SheetPoint {
  l: number;
  r: number;
  z: number;
}

/**
 * The slice through the middle, laid out as a surface in ordinary space:
 * radius r and height z(l) = ∫√(1 − r'²) dl. Symmetric, from l = −L to +L.
 */
export function sheet(shape: Shape, out: number, half = 64): SheetPoint[] {
  const a = tunnelHalf(shape);
  const L = a + out;
  const side: SheetPoint[] = [{ l: 0, r: 1, z: 0 }];
  let z = 0;
  let last = 0;
  for (let i = 1; i <= half; i++) {
    // A quarter of the rows for the tunnel, the rest packed towards its end.
    const tunnel = a > 0 ? Math.max(2, Math.round(half / 4)) : 0;
    const l = i <= tunnel ? (a * i) / tunnel : a + out * ((i - tunnel) / (half - tunnel)) ** 2.4;
    const steps = 12;
    const h = (l - last) / steps;
    for (let k = 0; k < steps; k++) {
      const { r1 } = profile(shape, last + (k + 0.5) * h);
      z += h * Math.sqrt(Math.max(0, 1 - r1 * r1));
    }
    side.push({ l, r: profile(shape, l).r, z });
    last = l;
  }
  side[side.length - 1].l = L;
  return [...side.slice(1).reverse().map((p) => ({ l: -p.l, r: p.r, z: -p.z })), ...side];
}
