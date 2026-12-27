/**
 * Where the light of each pixel came from, as one small table.
 *
 * The wormhole looks the same from every side, so a ray's fate depends only on
 * the angle θ between it and the line through the throat (θ = 0 looks along
 * −l, from our side to the other). A ray stays in one plane, with b = r·sin θ
 * conserved:   l' = p,   p' = b²·r'/r³,   φ' = b/r².
 * b below the throat's radius crosses, b above it turns back. At the critical
 * angle between the two, light circles the throat for ever, and φ grows like
 * the logarithm of the distance from it. So the table has two halves, one on
 * each side of the critical angle, with columns evenly spaced in that logarithm.
 *
 * Each column holds four angles, all measured round the wormhole from the
 * camera: where the ray points when it is far away (ψ), and where it passes the
 * marker spheres, our mouth and the other mouth. Which of the last two a ray
 * meets is the same for a whole half; see `meets`.
 */
import { BUOY_OUT, profile, tunnelHalf, type Shape } from "./physics";

/** Columns in each half. */
export const HALF = 144;
/** Angle at which the logarithmic spacing takes over. */
export const EPS = 1e-4;
/** Traced this far beyond the mouth; straight from there. */
const FAR = 60;
/** Safety only: a ray that hugs the critical angle needs about 200. */
const MAX_STEPS = 4000;

export type Fate = "ours" | "other" | "captured";

export interface Ray {
  fate: Fate;
  psi: number;
  buoy: number;
  mouth: number;
  farMouth: number;
}

export interface RayTable {
  /** Critical angle. Half 0 is θ below it, half 1 above. */
  critical: number;
  fates: [Fate, Fate];
  /** For each half: whether its rays pass our mouth and the other mouth. */
  meets: [[boolean, boolean], [boolean, boolean]];
  /** ψ, buoy, our mouth, other mouth; half 0 then half 1, nearest the critical angle first. */
  data: Float32Array;
}

export interface PathPoint {
  l: number;
  phi: number;
}

/** Cubic with values f0, f1 and slopes s0, s1 (per step) at its ends. */
const cubic = (f0: number, s0: number, f1: number, s1: number, t: number) => {
  const u = 1 - t;
  return f0 * u * u * (1 + 2 * t) + s0 * t * u * u + f1 * t * t * (3 - 2 * t) - s1 * t * t * u;
};

/** One ray from l0 at angle θ. `path` collects its points for the drawing. */
export function traceRay(shape: Shape, l0: number, theta: number, path?: PathPoint[], accuracy = 1): Ray {
  const a = tunnelHalf(shape);
  const soft = shape.kind === "ellis" ? 1 : shape.width / 1.42953;
  const b = profile(shape, l0).r * Math.sin(theta);
  const b2 = b * b;
  let l = l0;
  let p = -Math.cos(theta);
  let phi = 0;
  const ray: Ray = { fate: "ours", psi: 0, buoy: 0, mouth: 0, farMouth: 0 };
  const shells = [
    { at: a, set: (v: number) => (ray.mouth = v) },
    { at: -a, set: (v: number) => (ray.farMouth = v) },
    { at: a + BUOY_OUT, set: (v: number) => (ray.buoy = v) },
    { at: -a - BUOY_OUT, set: (v: number) => (ray.buoy = v) },
  ];
  path?.push({ l, phi });
  for (let i = 0; i < MAX_STEPS; i++) {
    const from = l;
    const phi0 = phi;
    const p0 = p;
    let time = 0;
    if (Math.abs(l) < a && Math.abs(p) > 1e-9) {
      // Inside the tunnel r = 1: the ray is a helix, so cross it in one go.
      const end = Math.sign(p) * a;
      time = (end - l) / p;
      if (path) {
        const n = Math.min(400, Math.ceil((b * time) / 0.15));
        for (let k = 1; k < n; k++) path.push({ l: l + (p * time * k) / n, phi: phi + (b * time * k) / n });
      }
      l = end + Math.sign(p) * 1e-12;
      phi += b * time;
    } else {
      const s = Math.max(0, Math.abs(l) - a);
      const h = (accuracy * Math.min(0.17 * (soft + s), 0.12 + 0.17 * s)) / Math.max(0.2, Math.abs(p));
      time = h;
      // Runge–Kutta–Nyström: the force depends on place only.
      const q1 = profile(shape, l);
      const k1 = (b2 * q1.r1) / q1.r ** 3;
      const q2 = profile(shape, l + 0.5 * h * p + 0.125 * h * h * k1);
      const k2 = (b2 * q2.r1) / q2.r ** 3;
      const q3 = profile(shape, l + h * p + 0.5 * h * h * k2);
      const k3 = (b2 * q3.r1) / q3.r ** 3;
      l += h * p + (h * h * (k1 + 2 * k2)) / 6;
      p += (h * (k1 + 4 * k2 + k3)) / 6;
      phi += (h * b * (1 / (q1.r * q1.r) + 4 / (q2.r * q2.r) + 1 / (q3.r * q3.r))) / 6;
    }
    for (const shell of shells) {
      if (from !== l && (from - shell.at) * (l - shell.at) <= 0 && from !== shell.at) {
        // Where in the step it happens, by halving, then φ at that moment.
        let lo = 0;
        let hi = 1;
        for (let k = 0; k < 22; k++) {
          const mid = (lo + hi) / 2;
          if ((cubic(from, p0 * time, l, p * time, mid) - shell.at) * (from - shell.at) > 0) lo = mid;
          else hi = mid;
        }
        const s0 = (b * time) / profile(shape, from).r ** 2;
        const s1 = (b * time) / profile(shape, l).r ** 2;
        shell.set(cubic(phi0, s0, phi, s1, lo));
      }
    }
    path?.push({ l, phi });
    if (Math.abs(l) > a + FAR && l * p > 0) break;
  }
  const { r } = profile(shape, l);
  ray.fate = l > 0 ? "ours" : "other";
  // The rest of the way is straight: it turns by the angle left to the radius.
  ray.psi = phi + Math.atan2(b / r, Math.abs(p));
  return ray;
}

/** The angle, from the line through the throat, at which light neither crosses nor returns. */
export function criticalAngle(shape: Shape, l0: number): number {
  const angle = Math.asin(1 / profile(shape, l0).r);
  return l0 >= 0 ? angle : Math.PI - angle;
}

/** Distance from the critical angle of column i, in a half that is `span` wide. */
export const columnAngle = (i: number, span: number) => EPS * (Math.exp((i / (HALF - 1)) * Math.log1p(span / EPS)) - 1);

/** Fills a table from any tracer; the bridge has its own. */
export function fillTable(critical: number, trace: (theta: number) => Ray): Float32Array {
  const data = new Float32Array(HALF * 2 * 4);
  for (let half = 0; half < 2; half++) {
    const span = half === 0 ? critical : Math.PI - critical;
    for (let i = 0; i < HALF; i++) {
      // The critical ray itself never arrives; stand just beside it.
      const d = Math.max(columnAngle(i, span), EPS * 0.02);
      const ray = trace(half === 0 ? Math.max(0, critical - d) : Math.min(Math.PI, critical + d));
      data.set([ray.psi, ray.buoy, ray.mouth, ray.farMouth], (half * HALF + i) * 4);
    }
  }
  return data;
}

export function buildRayTable(shape: Shape, l0: number): RayTable {
  const a = tunnelHalf(shape);
  const critical = criticalAngle(shape, l0);
  return {
    critical,
    fates: ["other", "ours"],
    meets: [
      [l0 > a, l0 > -a],
      [l0 < a, l0 < -a],
    ],
    data: fillTable(critical, (theta) => traceRay(shape, l0, theta)),
  };
}

/** Reads one of the four angles at θ, as the shader does. */
export function lookUp(table: RayTable, theta: number, channel: 0 | 1 | 2 | 3 = 0): { fate: Fate; angle: number } {
  const half = theta < table.critical ? 0 : 1;
  const span = half === 0 ? table.critical : Math.PI - table.critical;
  const u = (Math.log1p(Math.abs(theta - table.critical) / EPS) / Math.log1p(span / EPS)) * (HALF - 1);
  const i = Math.min(HALF - 2, Math.max(0, Math.floor(u)));
  const at = (k: number) => table.data[(half * HALF + k) * 4 + channel];
  return { fate: table.fates[half], angle: at(i) + (at(i + 1) - at(i)) * Math.min(1, u - i) };
}

/**
 * Every direction in which a marker on `side` is seen, for a marker at angle β
 * round the wormhole from the camera. `flip` means the ray leaves away from it
 * and comes round the back. Fewest turns first.
 */
export function markerImages(table: RayTable, side: Fate, beta: number, turns = 2): { theta: number; flip: boolean; angle: number }[] {
  const half = table.fates.indexOf(side);
  if (half < 0) return [];
  const span = half === 0 ? table.critical : Math.PI - table.critical;
  const found: { theta: number; flip: boolean; angle: number }[] = [];
  for (let k = 0; k <= turns; k++) {
    for (const flip of [false, true]) {
      const target = (flip ? 2 * Math.PI - beta : beta) + 2 * Math.PI * k;
      for (let i = 0; i < HALF - 1; i++) {
        const v0 = table.data[(half * HALF + i) * 4 + 1];
        const v1 = table.data[(half * HALF + i + 1) * 4 + 1];
        if ((v0 - target) * (v1 - target) > 0 || v0 === v1) continue;
        const d = columnAngle(i + (target - v0) / (v1 - v0), span);
        found.push({ theta: half === 0 ? table.critical - d : table.critical + d, flip, angle: target });
        break;
      }
    }
  }
  return found.sort((x, y) => x.angle - y.angle);
}
