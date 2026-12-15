/**
 * Where a point near the hole appears on screen, lensing included.
 *
 * Light from the camera (hovering at distance D) is traced once per launch
 * angle α in the orbit equation u'' + u = (3/2)·u², u = 1/r, and the table
 * stores log r at fixed steps of the swept angle φ. A point at radius r_e and
 * angle ψ from the camera's axis then shows up wherever some ray passes
 * r = r_e at φ = ψ (the primary image) or at φ = 2π − ψ, going round the
 * other side of the hole (the secondary image). Rebuild when D changes.
 *
 * α here is the launch angle of the coordinate (Cartesian) ray, measured from
 * the direction to the hole. A hovering observer sees it at a different angle:
 * tan α_seen = √(1 − 1/D)·tan α. See physics.ts.
 */
import { SHADOW_B, lapse, type Vec3 } from "./physics";

/** Columns per full turn of φ. */
const COLUMNS = 256;
const SUBSTEPS = 2;
const LOG_CAPTURED = Math.log(0.5);
const LOG_ESCAPED = Math.log(1e6);

export interface LensTable {
  D: number;
  alphas: Float64Array;
  /** log r for ray i at φ = j·2π/COLUMNS, row-major [i * (COLUMNS + 1) + j]. */
  logR: Float32Array;
}

/** Launch angle (coordinate) of the ray that just grazes the photon sphere. */
export function criticalAlpha(D: number) {
  const f = lapse(D);
  const sinSeen = Math.min(1, (SHADOW_B / D) * Math.sqrt(f));
  const seen = Math.asin(sinSeen);
  return Math.atan2(Math.tan(seen), Math.sqrt(f));
}

function launchAngles(D: number): Float64Array {
  const set: number[] = [];
  const uniform = 360;
  for (let i = 0; i < uniform; i++) set.push(0.002 + ((Math.PI - 0.004) * i) / (uniform - 1));
  // Rays near the shadow edge wind round the hole: sample them densely.
  const crit = criticalAlpha(D);
  const dense = 160;
  for (let i = 1; i <= dense; i++) {
    const s = (i / dense) ** 2 * 0.15;
    if (crit - s > 0.001) set.push(crit - s);
    if (crit + s < Math.PI - 0.001) set.push(crit + s);
  }
  set.push(crit);
  set.sort((a, b) => a - b);
  return Float64Array.from(set);
}

export function buildLensTable(D: number): LensTable {
  const alphas = launchAngles(D);
  const stride = COLUMNS + 1;
  const logR = new Float32Array(alphas.length * stride);
  const dphi = (2 * Math.PI) / COLUMNS / SUBSTEPS;
  const acc = (u: number) => 1.5 * u * u - u;
  for (let i = 0; i < alphas.length; i++) {
    let u = 1 / D;
    let w = u / Math.tan(alphas[i]);
    let state: "live" | "captured" | "escaped" = "live";
    const row = i * stride;
    logR[row] = Math.log(D);
    for (let j = 1; j <= COLUMNS; j++) {
      if (state === "live") {
        for (let s = 0; s < SUBSTEPS; s++) {
          const k1u = w, k1w = acc(u);
          const k2u = w + 0.5 * dphi * k1w, k2w = acc(u + 0.5 * dphi * k1u);
          const k3u = w + 0.5 * dphi * k2w, k3w = acc(u + 0.5 * dphi * k2u);
          const k4u = w + dphi * k3w, k4w = acc(u + dphi * k3u);
          u += (dphi / 6) * (k1u + 2 * k2u + 2 * k3u + k4u);
          w += (dphi / 6) * (k1w + 2 * k2w + 2 * k3w + k4w);
          if (u >= 1) {
            state = "captured";
            break;
          }
          if (u <= 1e-6) {
            state = "escaped";
            break;
          }
        }
      }
      logR[row + j] = state === "captured" ? LOG_CAPTURED : state === "escaped" ? LOG_ESCAPED : -Math.log(u);
    }
  }
  return { D, alphas, logR };
}

export interface LensImage {
  /** Unit direction, from the camera, in which the image is seen. */
  dir: Vec3;
  /** 0 for the primary image, 1 for the one that goes round the hole. */
  order: 0 | 1;
}

/**
 * The images of the point `p` seen from the camera at `cam` (|cam| must be
 * the table's D). Writes into `out` and returns how many it found (at most 3).
 * With no table, light runs straight and there is a single image.
 */
export function lensImages(table: LensTable | null, cam: Vec3, p: Vec3, out: LensImage[]): number {
  const D = Math.hypot(cam[0], cam[1], cam[2]);
  const c: Vec3 = [cam[0] / D, cam[1] / D, cam[2] / D];
  if (!table) {
    const d: Vec3 = [p[0] - cam[0], p[1] - cam[1], p[2] - cam[2]];
    const l = Math.hypot(d[0], d[1], d[2]) || 1;
    out[0].dir = [d[0] / l, d[1] / l, d[2] / l];
    out[0].order = 0;
    return 1;
  }
  const re = Math.hypot(p[0], p[1], p[2]);
  if (re <= 1) return 0;
  const e: Vec3 = [p[0] / re, p[1] / re, p[2] / re];
  const cosPsi = Math.max(-1, Math.min(1, c[0] * e[0] + c[1] * e[1] + c[2] * e[2]));
  const psi = Math.acos(cosPsi);
  // Unit vector in the plane of camera, hole and point, at right angles to the camera axis.
  let q: Vec3 = [e[0] - cosPsi * c[0], e[1] - cosPsi * c[1], e[2] - cosPsi * c[2]];
  let ql = Math.hypot(q[0], q[1], q[2]);
  if (ql < 1e-6) {
    q = Math.abs(c[1]) < 0.9 ? [c[2], 0, -c[0]] : [1, 0, 0];
    ql = Math.hypot(q[0], q[1], q[2]);
  }
  q = [q[0] / ql, q[1] / ql, q[2] / ql];

  const logRe = Math.log(re);
  const sf = Math.sqrt(lapse(D));
  const stride = COLUMNS + 1;
  const n = table.alphas.length;
  let found = 0;
  for (let order = 0 as 0 | 1; order <= 1; order = (order + 1) as 0 | 1) {
    const phi = order === 0 ? psi : 2 * Math.PI - psi;
    const side = order === 0 ? 1 : -1;
    const s = (phi / (2 * Math.PI)) * COLUMNS;
    const j = Math.min(COLUMNS - 1, Math.floor(s));
    const t = s - j;
    let prev = 0;
    for (let i = 0; i < n; i++) {
      const row = i * stride;
      const g = table.logR[row + j] * (1 - t) + table.logR[row + j + 1] * t - logRe;
      if (i > 0 && (prev < 0) !== (g < 0)) {
        const k = prev / (prev - g);
        const alpha = table.alphas[i - 1] + (table.alphas[i] - table.alphas[i - 1]) * k;
        // Back from the coordinate direction to what the hovering camera sees.
        const radial = -Math.cos(alpha) / sf;
        const across = Math.sin(alpha) * side;
        const l = Math.hypot(radial, across);
        const img = out[found];
        img.dir = [
          (radial * c[0] + across * q[0]) / l,
          (radial * c[1] + across * q[1]) / l,
          (radial * c[2] + across * q[2]) / l,
        ];
        img.order = order;
        found++;
        if (found >= out.length || found >= 3) return found;
        // One image per branch is enough to draw.
        break;
      }
      prev = g;
    }
  }
  return found;
}
