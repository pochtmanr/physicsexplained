/**
 * The Einstein–Rosen bridge: the empty wormhole hidden in Schwarzschild's
 * solution. Units: r_s = 1, c = 1.
 *
 * Kruskal's coordinates T (time) and X (across) cover all of it:
 *   (1 − r)·eʳ = T² − X²,   ds² = (4·e⁻ʳ/r)(−dT² + dX²) + r²dΩ²
 * Light moves at 45°. X > |T| is our outside, X < −|T| the other one, and r = 0
 * is the curve T² − X² = 1. The bridge is the slice T = constant: its narrowest
 * place, X = 0, opens at T = −1, is widest (r = 1) at T = 0, and shuts at T = 1.
 */
import { fillTable, type Ray, type RayTable } from "./ray-table";
import { BUOY_OUT, type SheetPoint } from "./physics";

export const BRIDGE_T: readonly [number, number] = [-0.98, 1.7];

/** r at (T, X); 0 on and beyond the singularity. */
export function kruskalRadius(T: number, X: number): number {
  const k = X * X - T * T; // (r − 1)·eʳ
  if (k <= -1) return 0;
  // Newton, from a start on the convex side of the root.
  let r = k > 0 ? 1 + Math.log1p(k) : 1 + k * 0.5;
  for (let i = 0; i < 60; i++) {
    const e = Math.exp(r);
    const step = ((r - 1) * e - k) / Math.max(1e-9, r * e);
    r = Math.max(1e-7, r - step);
    if (Math.abs(step) < 1e-12) break;
  }
  return r;
}

/** Radius of the narrowest place at Kruskal time T; 0 once it has shut. */
export const throatRadius = (T: number) => kruskalRadius(T, 0);

/** Time on a clock at the throat, in r_s/c, counted from when it is widest. */
export function throatClock(T: number): number {
  const r = throatRadius(T);
  // The throat falls in like a stone let go at r = 1: a cycloid.
  const eta = Math.acos(Math.min(1, Math.max(-1, 2 * r - 1)));
  return Math.sign(T) * 0.5 * (eta + Math.sin(eta));
}

/** From widest to shut, on the throat's own clock. */
export const CLOSING_TIME = Math.PI / 2;

/** Our side's X for a hovering observer at radius r at Kruskal time T. */
export const outsideX = (r: number, T: number) => Math.sqrt(Math.max(0, T * T + (r - 1) * Math.exp(r)));

/** A pulse sent inwards keeps V = T + X. This one passes the middle before it shuts. */
export const PULSE_V = 0.35;
export const pulseX = (T: number, V = PULSE_V) => V - T;
/** Where the pulse meets r = 0. */
export const pulseEnd = (V = PULSE_V) => ({ T: (V + 1 / V) / 2, X: (V - 1 / V) / 2 });

/**
 * The slice at time T as a surface, from the other side (X < 0) to ours. After
 * T = 1 the two halves no longer touch: each ends in a point.
 */
export function bridgeSheet(T: number, rOut: number, half = 64): SheetPoint[] {
  const start = Math.abs(T) > 1 ? Math.sqrt(T * T - 1) : 0;
  const end = outsideX(rOut, T);
  const side: SheetPoint[] = [];
  let z = 0;
  let lastX = start;
  let lastR = kruskalRadius(T, start);
  side.push({ l: start, r: lastR, z: 0 });
  for (let i = 1; i <= half; i++) {
    const X = start + (end - start) * (i / half) ** 2;
    const steps = 6;
    for (let k = 1; k <= steps; k++) {
      const x = lastX + ((X - lastX) * k) / steps;
      const x0 = lastX + ((X - lastX) * (k - 1)) / steps;
      const r = kruskalRadius(T, x);
      const mid = Math.max(1e-4, 0.5 * (r + lastR));
      const dl2 = ((4 * Math.exp(-mid)) / mid) * (x - x0) ** 2;
      z += Math.sqrt(Math.max(0, dl2 - (r - lastR) ** 2));
      lastR = r;
    }
    lastX = X;
    side.push({ l: X, r: lastR, z });
  }
  return [...side.slice(1).reverse().map((p) => ({ l: -p.l, r: p.r, z: -p.z })), ...side];
}

/* ------------------------------------------------------------ from outside */

/** Critical impact parameter of Schwarzschild, in r_s. */
const SHADOW = 1.5 * Math.sqrt(3);

/** Half the angle of the black disc, for someone hovering at r. */
export function shadowAngle(r: number): number {
  const angle = Math.asin(Math.min(1, (SHADOW / r) * Math.sqrt(1 - 1 / r)));
  return r >= 1.5 ? angle : Math.PI - angle;
}

/**
 * Light reaching someone hovering at radius r, traced backwards in
 * u'' + u = (3/2)·u², u = 1/r. Nothing comes from the other side: rays that go
 * in end on the horizon, black.
 */
export function traceOutside(r0: number, theta: number): Ray {
  const sin = Math.sin(theta);
  const ray: Ray = { fate: "ours", psi: Math.PI - theta, buoy: Math.PI - theta, mouth: 0, farMouth: 0 };
  if (sin < 1e-6) {
    if (theta < 1) return { ...ray, fate: "captured", psi: 0, buoy: 0 };
    return { ...ray, psi: 0, buoy: 0 };
  }
  const f = 1 - 1 / r0;
  let u = 1 / r0;
  // b = r0·sin θ/√f; (du/dφ)² = 1/b² − u²(1 − u). θ below 90° heads inwards.
  const b = (r0 * sin) / Math.sqrt(f);
  let w = Math.sign(Math.cos(theta)) * Math.sqrt(Math.max(0, 1 / (b * b) - u * u * (1 - u)));
  const uBuoy = 1 / (1 + BUOY_OUT);
  let phi = 0;
  const h = 0.06;
  for (let i = 0; i < 4000; i++) {
    const g = (v: number) => 1.5 * v * v - v;
    const k1 = g(u);
    const k2 = g(u + 0.5 * h * w + 0.125 * h * h * k1);
    const k3 = g(u + h * w + 0.5 * h * h * k2);
    const next = u + h * w + (h * h * (k1 + 2 * k2)) / 6;
    if (u > uBuoy && next <= uBuoy) ray.buoy = phi + (h * (u - uBuoy)) / (u - next);
    if (next >= 1) {
      const at = phi + (h * (1 - u)) / (next - u);
      return { fate: "captured", psi: at, buoy: at, mouth: at, farMouth: at };
    }
    if (next <= 0) {
      ray.psi = phi + (h * u) / (u - next);
      return ray;
    }
    u = next;
    w += (h * (k1 + 4 * k2 + k3)) / 6;
    phi += h;
  }
  ray.psi = phi;
  return ray;
}

export function buildBridgeTable(r0: number): RayTable {
  const critical = shadowAngle(r0);
  return {
    critical,
    fates: ["captured", "ours"],
    meets: [
      [true, false],
      [false, false],
    ],
    data: fillTable(critical, (theta) => traceOutside(r0, theta)),
  };
}

/** The camera hovers this far from the centre when the slider says l. */
export const bridgeCameraRadius = (l: number) => 1 + Math.max(0.5, l);


