/**
 * Turning clicks and drags into test particles. What the user points at is
 * found by following the light from that pixel back into the scene, bent as
 * it is drawn, so a click on the arc of disk above the shadow (light from
 * the disk's far side) picks a point on the far side.
 */
import type { HoleView } from "./black-hole-scene";
import {
  PHOTON_SPHERE,
  advanceParticle,
  launchParticle,
  traceToDisk,
  type Particle,
  type Vec3,
} from "./physics";

/** Closest a particle may be dropped: just outside the photon sphere. */
export const MIN_DROP_RADIUS = PHOTON_SPHERE + 0.15;
export const MAX_DROP_RADIUS = 60;

export function pixelDirection(view: HoleView, ndcX: number, ndcY: number): Vec3 {
  const { forward: f, right: r, up: u, tanHalf, aspect } = view;
  const x = ndcX * aspect * tanHalf;
  const y = ndcY * tanHalf;
  const d: Vec3 = [f[0] + x * r[0] + y * u[0], f[1] + x * r[1] + y * u[1], f[2] + x * r[2] + y * u[2]];
  const l = Math.hypot(d[0], d[1], d[2]);
  return [d[0] / l, d[1] / l, d[2] / l];
}

/** The point of the disk plane seen at this pixel, or null if it is the hole or the sky. */
export function pickDisk(view: HoleView, ndcX: number, ndcY: number, lensing: boolean): Vec3 | null {
  const hit = traceToDisk(view.cam, pixelDirection(view, ndcX, ndcY), lensing);
  if (!hit.disk) return null;
  const r = Math.hypot(hit.disk[0], hit.disk[2]);
  return r >= MIN_DROP_RADIUS && r <= MAX_DROP_RADIUS ? hit.disk : null;
}

/** Where the straight line through this pixel meets the disk plane (for drag ends off the disk). */
export function planePoint(view: HoleView, ndcX: number, ndcY: number): Vec3 | null {
  const d = pixelDirection(view, ndcX, ndcY);
  const c = view.cam;
  if (Math.abs(d[1]) < 1e-4) return null;
  const t = -c[1] / d[1];
  if (t <= 0) return null;
  return [c[0] + d[0] * t, 0, c[2] + d[2] * t];
}

/**
 * Velocity for a drag from `start` to `end` on the disk plane, as a fraction
 * of c. A drag about three quarters of the start radius long reaches escape speed.
 */
export function throwVelocity(start: Vec3, end: Vec3): Vec3 {
  const r = Math.hypot(start[0], start[2]);
  const dx = end[0] - start[0];
  const dz = end[2] - start[2];
  const length = Math.hypot(dx, dz);
  if (length < 1e-6) return [0, 0, 0];
  const escape = Math.sqrt(1 / r);
  const speed = Math.min(0.97, (length / r) * escape * 1.3);
  return [(dx / length) * speed, 0, (dz / length) * speed];
}

/** Where a particle launched like this would go: points along the next stretch of its path. */
export function predictPath(id: number, start: Vec3, beta: Vec3, points = 160): Vec3[] {
  const p: Particle = launchParticle(id, start, beta);
  const path: Vec3[] = [];
  const r0 = Math.hypot(start[0], start[2]);
  // About one and a half turns of a circular orbit at the start radius.
  const span = 1.5 * 2 * Math.PI * Math.sqrt((2 * r0 * r0 * r0));
  const dt = span / points;
  for (let i = 0; i < points && p.alive; i++) {
    advanceParticle(p, dt);
    if (p.alive) path.push([...p.x]);
  }
  return path;
}
