/**
 * Schwarzschild physics for the black-hole playground. Pure TS, no React.
 *
 * Units: lengths in Schwarzschild radii (r_s = 2GM/c² = 1, so M = ½) and c = 1,
 * so times are in r_s/c. The hole sits at the origin; the accretion disk lies
 * in the xz plane (y is the disk's axis).
 *
 * Both light and test particles use the same trick: in Cartesian coordinates a
 * Schwarzschild geodesic is a Newtonian orbit under an extra central force.
 *   light:     d²x/dλ² = −(3/2)·h²·x/r⁵                 (shape exact, λ affine)
 *   particles: d²x/dτ² = −½·x/r³ − (3/2)·h²·x/r⁵         (exact in proper time τ)
 * with h = |x × dx/dλ| the conserved angular momentum. The shader traces light
 * the same way, so what is drawn and what is computed here agree.
 */

import {
  circularOrbitRadii,
  effectivePotential,
  iscoRadius,
  photonSphereRadius,
} from "@/lib/physics/relativity/the-schwarzschild-metric";

export { effectivePotential };

export type Vec3 = [number, number, number];

/** Photon sphere: light can circle the hole here (unstable). */
export const PHOTON_SPHERE = photonSphereRadius();
/** Innermost stable circular orbit; the disk's inner edge. */
export const ISCO = iscoRadius();
/** Critical impact parameter (3√3/2)·r_s: the edge of the shadow. */
export const SHADOW_B = 1.5 * Math.sqrt(3);

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);
function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function normalize(a: Vec3): Vec3 {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
}

/** Lapse factor 1 − r_s/r: the clock rate of a hovering observer, squared. */
export const lapse = (r: number) => 1 - 1 / r;

/** Speed of a circular orbit at r, measured by a hovering observer there (fraction of c). */
export function circularSpeed(r: number): number {
  return r <= PHOTON_SPHERE ? 1 : Math.sqrt(0.5 / (r - 1));
}

/** Angular speed of a circular orbit as seen from far away: Kepler's law, exactly. */
export const keplerOmega = (r: number) => Math.sqrt(0.5 / (r * r * r));

/* ------------------------------------------------------------- particles */

export type OrbitKind = "bound" | "plunge" | "escape" | "captured";

export interface Particle {
  id: number;
  /** Position and velocity dx/dτ (proper time). */
  x: Vec3;
  v: Vec3;
  /** Conserved energy and angular momentum per unit mass. */
  E: number;
  L: number;
  /** Coordinate time since launch, r_s/c. */
  age: number;
  /** Proper time since launch: what the particle's own clock shows. */
  tau: number;
  alive: boolean;
}

/**
 * A particle at `x` thrown with velocity `beta` (fraction of c), measured by
 * an observer hovering there. Speeds at or above c are trimmed.
 */
export function launchParticle(id: number, x: Vec3, beta: Vec3): Particle {
  const r = len(x);
  let b = beta;
  const speed = len(b);
  if (speed > 0.98) b = [(b[0] * 0.98) / speed, (b[1] * 0.98) / speed, (b[2] * 0.98) / speed];
  const n = normalize(x);
  const br = dot(b, n);
  const bt: Vec3 = [b[0] - br * n[0], b[1] - br * n[1], b[2] - br * n[2]];
  const gamma = 1 / Math.sqrt(1 - dot(b, b));
  const f = lapse(r);
  // Radial part shrinks by √f between the hovering frame and coordinate r.
  const vr = gamma * br * Math.sqrt(f);
  const v: Vec3 = [
    gamma * bt[0] + vr * n[0],
    gamma * bt[1] + vr * n[1],
    gamma * bt[2] + vr * n[2],
  ];
  return {
    id,
    x: [...x],
    v,
    E: gamma * Math.sqrt(f),
    L: len(cross(x, v)),
    age: 0,
    tau: 0,
    alive: r > 1,
  };
}

/** A particle on a circular orbit through `x`, moving counter-clockwise about +y like the disk. */
export function circularParticle(id: number, x: Vec3): Particle {
  const r = len(x);
  const along = normalize([-x[2], 0, x[0]]);
  const s = Math.min(circularSpeed(r), 0.97);
  return launchParticle(id, x, [along[0] * s, along[1] * s, along[2] * s]);
}

function accel(x: Vec3, h2: number, out: Vec3) {
  const r2 = dot(x, x);
  const r = Math.sqrt(r2);
  const k = -0.5 / (r2 * r) - (1.5 * h2) / (r2 * r2 * r);
  out[0] = k * x[0];
  out[1] = k * x[1];
  out[2] = k * x[2];
}

const ka: Vec3 = [0, 0, 0];
const kb: Vec3 = [0, 0, 0];
const kc: Vec3 = [0, 0, 0];
const kd: Vec3 = [0, 0, 0];
const xt: Vec3 = [0, 0, 0];

/** One Runge–Kutta–Nyström step (4th order, for x'' = a(x)) of dτ in proper time. */
function rk4(p: Particle, dtau: number) {
  const h2 = p.L * p.L;
  const { x, v } = p;
  const h = dtau;
  accel(x, h2, ka);
  for (let i = 0; i < 3; i++) xt[i] = x[i] + 0.5 * h * v[i] + 0.125 * h * h * ka[i];
  accel(xt, h2, kb);
  for (let i = 0; i < 3; i++) xt[i] = x[i] + 0.5 * h * v[i] + 0.125 * h * h * kb[i];
  accel(xt, h2, kc);
  for (let i = 0; i < 3; i++) xt[i] = x[i] + h * v[i] + 0.5 * h * h * kc[i];
  accel(xt, h2, kd);
  for (let i = 0; i < 3; i++) {
    x[i] += h * v[i] + ((h * h) / 6) * (ka[i] + kb[i] + kc[i]);
    v[i] += (h / 6) * (ka[i] + 2 * kb[i] + 2 * kc[i] + kd[i]);
  }
}

/** Below this the particle counts as gone: its light is redshifted to nothing. */
export const HORIZON_CUTOFF = 1.004;
/** Past this a particle has left the scene. */
export const ESCAPE_RADIUS = 160;

/**
 * Advance by `dt` of coordinate time (the far-away clock that also turns the
 * disk). Near the horizon a coordinate second is almost no proper time, so
 * the particle seems to slow and freeze there, as it would to a distant eye.
 */
export function advanceParticle(p: Particle, dt: number) {
  if (!p.alive) return;
  let left = dt;
  let guard = 0;
  while (left > 1e-9 && guard++ < 4000) {
    const r = len(p.x);
    if (r < HORIZON_CUTOFF || r > ESCAPE_RADIUS) {
      p.alive = false;
      return;
    }
    // Steps small against the local orbit time, and smaller still near the hole.
    const step = Math.min(left, 0.02 * r * Math.sqrt(r), 0.6 * (r - 1) + 0.002);
    const f = lapse(r);
    const dtau = (step * f) / p.E;
    rk4(p, dtau);
    p.age += step;
    p.tau += dtau;
    left -= step;
  }
}

export function radius(p: Particle) {
  return len(p.x);
}

/** Radial velocity dr/dτ. */
export function radialVelocity(p: Particle) {
  return dot(p.x, p.v) / len(p.x);
}

/** Speed measured by an observer hovering where the particle is (fraction of c). */
export function localSpeed(p: Particle) {
  const f = lapse(len(p.x));
  return Math.sqrt(Math.max(0, 1 - f / (p.E * p.E)));
}

/** Proper seconds per far-away second: how fast the particle's clock runs, as seen from afar. */
export function clockRate(p: Particle) {
  return Math.max(0, lapse(len(p.x)) / p.E);
}

/** Radius of the top of the potential barrier for angular momentum L, if there is one. */
export function barrierRadius(L: number): number | null {
  return circularOrbitRadii(L)?.unstable ?? null;
}

/** Radius of the stable circular orbit for angular momentum L, if there is one. */
export function stableRadius(L: number): number | null {
  return circularOrbitRadii(L)?.stable ?? null;
}

/** What the particle will do, from its conserved E and L and where it is now. */
export function classify(p: Particle): OrbitKind {
  if (!p.alive) return len(p.x) <= HORIZON_CUTOFF + 1e-6 ? "captured" : "escape";
  const r = len(p.x);
  const rdot = radialVelocity(p);
  const E2 = p.E * p.E;
  const rb = barrierRadius(p.L);
  const overBarrier = rb === null || E2 >= effectivePotential(rb, p.L);
  if (overBarrier) {
    if (rdot < 0) return "plunge";
    return p.E >= 1 ? "escape" : "plunge";
  }
  if (r < rb) return "plunge";
  return p.E >= 1 ? "escape" : "bound";
}

/* ----------------------------------------------------------------- light */

/**
 * Trace a light ray from far away with impact parameter b (in r_s), in the
 * orbit equation u'' + u = (3/2)·u², u = 1/r. Returns the total deflection
 * in radians, or null if the ray falls into the hole.
 */
export function photonDeflection(b: number, steps = 20000): number | null {
  // Start at u = 0 (infinity) with du/dφ = 1/b.
  let u = 0;
  let w = 1 / b;
  const dphi = (3 * Math.PI) / steps;
  const f = (uu: number) => 1.5 * uu * uu - uu;
  for (let i = 1; i <= steps * 4; i++) {
    const k1u = w, k1w = f(u);
    const k2u = w + 0.5 * dphi * k1w, k2w = f(u + 0.5 * dphi * k1u);
    const k3u = w + 0.5 * dphi * k2w, k3w = f(u + 0.5 * dphi * k2u);
    const k4u = w + dphi * k3w, k4w = f(u + dphi * k3u);
    const nu = u + (dphi / 6) * (k1u + 2 * k2u + 2 * k3u + k4u);
    w += (dphi / 6) * (k1w + 2 * k2w + 2 * k3w + k4w);
    if (nu >= 1) return null;
    if (nu <= 0) {
      // Interpolate where u crossed zero: the ray is back at infinity.
      const phi = (i - 1) * dphi + (dphi * u) / (u - nu);
      return phi - Math.PI;
    }
    u = nu;
  }
  return null;
}

/**
 * A hovering camera at distance D sees the shadow edge at this angle from the
 * hole's centre: sin α = (b_c / D)·√(1 − 1/D).
 */
export function shadowAngle(D: number) {
  return Math.asin(Math.min(1, (SHADOW_B / D) * Math.sqrt(lapse(D))));
}

/* ------------------------------------------------------ ray from a pixel */

export interface RayHit {
  /** Where the ray first crosses the disk plane, if it does. */
  disk: Vec3 | null;
  captured: boolean;
}

/**
 * Follow the light that reaches the camera at `origin` from direction `dir`
 * back into the scene (same integrator as the shader), and report where it
 * first crosses the disk plane y = 0. Used to place what the user clicks on.
 */
export function traceToDisk(origin: Vec3, dir: Vec3, lensing: boolean, maxR = 80, stopAtDisk = true): RayHit {
  const x: Vec3 = [...origin];
  const D = len(origin);
  const n = normalize(origin);
  const d = normalize(dir);
  let v: Vec3 = d;
  if (lensing) {
    // From the hovering camera's own view to the coordinate direction.
    const dr = dot(d, n);
    const s = Math.sqrt(lapse(D)) - 1;
    v = normalize([d[0] + dr * s * n[0], d[1] + dr * s * n[1], d[2] + dr * s * n[2]]);
  }
  const h2 = lensing ? dot(cross(x, v), cross(x, v)) : 0;
  const a: Vec3 = [0, 0, 0];
  for (let i = 0; i < 2000; i++) {
    const r = len(x);
    if (r < 1) return { disk: null, captured: true };
    if (r > Math.max(maxR, D * 1.2) && dot(x, v) > 0) break;
    const dt = Math.min(Math.max(0.02 * r, 0.01), 2);
    const prevY = x[1];
    const prev: Vec3 = [...x];
    if (lensing) {
      const r2 = r * r;
      const k = (-1.5 * h2) / (r2 * r2 * r);
      a[0] = k * x[0]; a[1] = k * x[1]; a[2] = k * x[2];
    }
    for (let j = 0; j < 3; j++) {
      v[j] += a[j] * dt;
      x[j] += v[j] * dt;
    }
    if (stopAtDisk && (prevY > 0) !== (x[1] > 0)) {
      const t = prevY / (prevY - x[1]);
      return {
        disk: [prev[0] + (x[0] - prev[0]) * t, 0, prev[2] + (x[2] - prev[2]) * t],
        captured: false,
      };
    }
  }
  return { disk: null, captured: false };
}
