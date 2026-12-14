/**
 * How far a ball goes when it is thrown at different angles, with or without
 * air. Pure maths: SI units, +x forward, +y up, angles in radians.
 *
 * Drag grows with the square of the speed, so it is fixed by one number: the
 * terminal speed, at which it equals the weight. The slowing-down it causes
 * is then g·(v/v_t)², against the motion.
 */
import { G_EARTH, type Vec2 } from "./projectile";

export interface Throw {
  /** Launch speed, m/s. */
  speed: number;
  /** Height of the launch point above the ground, m. */
  height: number;
  /** Terminal speed of the ball in air, m/s; null for no air. */
  terminal: number | null;
}

/** Time step of the numerical flight, s. */
const DT = 0.01;

interface State {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function slope(s: State, k: number): State {
  const drag = k * Math.hypot(s.vx, s.vy);
  return { x: s.vx, y: s.vy, vx: -drag * s.vx, vy: -G_EARTH - drag * s.vy };
}

const along = (s: State, d: State, h: number): State => ({
  x: s.x + d.x * h,
  y: s.y + d.y * h,
  vx: s.vx + d.vx * h,
  vy: s.vy + d.vy * h,
});

/** One fourth-order Runge-Kutta step. */
function step(s: State, k: number, h: number): State {
  const a = slope(s, k);
  const b = slope(along(s, a, h / 2), k);
  const c = slope(along(s, b, h / 2), k);
  const d = slope(along(s, c, h), k);
  const mix = (key: keyof State) => s[key] + (h / 6) * (a[key] + 2 * b[key] + 2 * c[key] + d[key]);
  return { x: mix("x"), y: mix("y"), vx: mix("vx"), vy: mix("vy") };
}

/** The path from launch to the ground. The last point is the landing. */
export function flightPath(angle: number, { speed, height, terminal }: Throw): Vec2[] {
  const vx = speed * Math.cos(angle);
  const vy = speed * Math.sin(angle);
  if (terminal === null) {
    const end = (vy + Math.sqrt(vy * vy + 2 * G_EARTH * height)) / G_EARTH;
    const n = 60;
    return Array.from({ length: n + 1 }, (_, i) => {
      const t = (end * i) / n;
      return { x: vx * t, y: i === n ? 0 : height + vy * t - 0.5 * G_EARTH * t * t };
    });
  }
  const k = G_EARTH / (terminal * terminal);
  let s: State = { x: 0, y: height, vx, vy };
  const points: Vec2[] = [{ x: 0, y: height }];
  // 100 s is far beyond any throw; it only guards against bad input.
  for (let i = 0; i < 100 / DT; i++) {
    const next = step(s, k, DT);
    if (next.y <= 0) {
      const part = s.y > next.y ? s.y / (s.y - next.y) : 0;
      points.push({ x: s.x + part * (next.x - s.x), y: 0 });
      return points;
    }
    points.push({ x: next.x, y: next.y });
    s = next;
  }
  return points;
}

/** Horizontal distance from the launch to the landing, m. */
export function throwRange(angle: number, thrown: Throw): number {
  const { speed, height, terminal } = thrown;
  if (terminal === null) {
    const vy = speed * Math.sin(angle);
    const time = (vy + Math.sqrt(vy * vy + 2 * G_EARTH * height)) / G_EARTH;
    return speed * Math.cos(angle) * time;
  }
  const path = flightPath(angle, thrown);
  return path[path.length - 1].x;
}

/** How steeply the ball comes down, as an angle below the horizontal, rad. */
export function landingAngle(angle: number, thrown: Throw): number {
  const { speed, height, terminal } = thrown;
  if (terminal === null) {
    const vy = speed * Math.sin(angle);
    return Math.atan2(Math.sqrt(vy * vy + 2 * G_EARTH * height), speed * Math.cos(angle));
  }
  const path = flightPath(angle, thrown);
  const end = path[path.length - 1];
  // The last step can be cut to almost nothing, so look a little further back.
  const before = path[Math.max(0, path.length - 3)];
  return Math.atan2(before.y - end.y, end.x - before.x);
}

/** The launch angle that carries farthest, rad. */
export function bestAngle(thrown: Throw): number {
  if (thrown.terminal === null) {
    const { speed, height } = thrown;
    return Math.atan(speed / Math.sqrt(speed * speed + 2 * G_EARTH * height));
  }
  // The range has a single peak, so thirds can be discarded one by one.
  let lo = 0;
  let hi = Math.PI / 2;
  while (hi - lo > 1e-4) {
    const a = lo + (hi - lo) / 3;
    const b = hi - (hi - lo) / 3;
    if (throwRange(a, thrown) < throwRange(b, thrown)) lo = a;
    else hi = b;
  }
  return (lo + hi) / 2;
}

/**
 * The other launch angle with the same range, or null when there is none: at
 * the best angle itself, and for a high throw from above the ground that falls
 * shorter than a level one.
 */
export function partnerAngle(angle: number, thrown: Throw, best = bestAngle(thrown)): number | null {
  const half = (0.5 * Math.PI) / 180;
  if (Math.abs(angle - best) < half) return null;
  const target = throwRange(angle, thrown);
  const low = angle > best;
  if (low && throwRange(0, thrown) > target + 1e-9) return null;
  let near = best; // longer than the target
  let far = low ? 0 : Math.PI / 2; // shorter than the target
  for (let i = 0; i < 24; i++) {
    const mid = (near + far) / 2;
    if (throwRange(mid, thrown) > target) near = mid;
    else far = mid;
  }
  return (near + far) / 2;
}
