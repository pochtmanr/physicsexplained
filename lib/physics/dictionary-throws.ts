/**
 * Maths for the dictionary figures on vectors, parabolas, range and the monkey
 * and the hunter. Pure functions: SI units unless said otherwise, angles in
 * radians, +y up.
 */
import { EARTH_RADIUS_M, GM_EARTH_SI } from "./constants";
import { G_EARTH, type Vec2, range } from "./projectile";
import { dragRange } from "./projectile-drag";

// ---- vector: the length of a sum ----

/** |a + b| for two lengths with an angle between them (cosine rule). */
export function sumLength(a: number, b: number, angle: number): number {
  return Math.sqrt(Math.max(0, a * a + b * b + 2 * a * b * Math.cos(angle)));
}

/** Angle from a to a + b; 0 when the sum vanishes. */
export function sumDirection(a: number, b: number, angle: number): number {
  const x = a + b * Math.cos(angle);
  const y = b * Math.sin(angle);
  return Math.hypot(x, y) < 1e-9 ? 0 : Math.atan2(y, x);
}

// ---- parabola: focus and directrix ----

/** Height of the parabola with its lowest point at 0 and focal length f. */
export function parabolaHeight(x: number, f: number): number {
  return (x * x) / (4 * f);
}

/** Distance from the point at x to the focus (0, f). */
export function toFocus(x: number, f: number): number {
  return Math.hypot(x, parabolaHeight(x, f) - f);
}

/** Distance from the point at x to the directrix, the line y = −f. */
export function toDirectrix(x: number, f: number): number {
  return parabolaHeight(x, f) + f;
}

/**
 * Where a pulse is after going `path`: it starts at (x, top), comes straight
 * down, bounces off the parabola and heads for the focus, where it stops.
 */
export function pulseAt(x: number, f: number, top: number, path: number): Vec2 {
  const y = parabolaHeight(x, f);
  const down = top - y;
  if (path <= down) return { x, y: top - path };
  const share = Math.min(1, (path - down) / toFocus(x, f));
  return { x: x * (1 - share), y: y + share * (f - y) };
}

// ---- parabola: the end of a long ellipse ----

export interface RoundThrow {
  /** v²R/GM: 1 for a circular orbit at the surface, 2 for escape. */
  lambda: number;
  /** Eccentricity of the ellipse. */
  e: number;
  /** Half the length of the ellipse, m. */
  a: number;
  /** Angle at the Earth's centre between launch and landing. */
  centralAngle: number;
  /** Distance along the ground, m. */
  range: number;
  /** Greatest height, m. */
  height: number;
  /** Closest approach to the Earth's centre, if nothing were in the way, m. */
  perigee: number;
}

/**
 * A throw above a round, airless, non-turning Earth, where gravity points to
 * the centre and weakens with distance. The path is part of an ellipse with
 * the centre of the Earth at one focus. Valid below the escape speed.
 */
export function roundThrow(speed: number, angle: number): RoundThrow {
  const R = EARTH_RADIUS_M;
  const lambda = (speed * speed * R) / GM_EARTH_SI;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  // 1 − e² first: it is tiny for a slow throw, and 1 − e would lose it.
  const oneMinusE2 = lambda * (2 - lambda) * c * c;
  const e = Math.sqrt(1 - oneMinusE2);
  const a = R / (2 - lambda);
  const centralAngle = 2 * Math.atan2(lambda * s * c, 1 - lambda * c * c);
  const perigee = (a * oneMinusE2) / (1 + e);
  return {
    lambda,
    e,
    a,
    centralAngle,
    range: R * centralAngle,
    // a·(1 + e) − R, written so that a slow throw keeps its digits.
    height: (R * lambda * s * s) / (1 - lambda + e),
    perigee,
  };
}

/** Range over flat ground with the same surface gravity GM/R², m. */
export function flatThrowRange(speed: number, angle: number): number {
  return range(speed, angle, GM_EARTH_SI / EARTH_RADIUS_M ** 2);
}

/** How much farther the round-Earth throw goes, as a fraction of the flat range. */
export function roundExcess(speed: number, angle: number): number {
  return roundThrow(speed, angle).range / flatThrowRange(speed, angle) - 1;
}

/**
 * The ellipse from launch to landing, as x along the ground at the launch
 * point and y above it, m. `turn` 2π gives the whole ellipse.
 */
export function roundThrowPath(speed: number, angle: number, n = 80, whole = false): Vec2[] {
  const { e, a, centralAngle } = roundThrow(speed, angle);
  const p = a * (1 - e * e);
  const half = centralAngle / 2;
  if (whole) {
    // Even steps along the ellipse, not in angle: it can be very thin.
    const b = a * Math.sqrt(1 - e * e);
    return Array.from({ length: n + 1 }, (_, i) => {
      const u = (2 * Math.PI * i) / n;
      const along = a * e + a * Math.cos(u);
      const across = b * Math.sin(u);
      return {
        x: along * Math.sin(half) + across * Math.cos(half),
        y: along * Math.cos(half) - across * Math.sin(half) - EARTH_RADIUS_M,
      };
    });
  }
  return Array.from({ length: n + 1 }, (_, i) => {
    const phi = (centralAngle * i) / n;
    const r = p / (1 - e * Math.cos(phi - half));
    return { x: r * Math.sin(phi), y: r * Math.cos(phi) - EARTH_RADIUS_M };
  });
}

// ---- range: how it grows with speed ----

/** Range over level ground, in air when the ball has a terminal speed. */
export function rangeAtSpeed(speed: number, angle: number, terminal: number | null): number {
  if (speed <= 0) return 0;
  return terminal === null ? range(speed, angle) : dragRange(speed, angle, terminal);
}

/** Range at twice the speed, over the range at this speed; 4 without air. */
export function doublingFactor(speed: number, angle: number, terminal: number | null): number {
  return rangeAtSpeed(2 * speed, angle, terminal) / rangeAtSpeed(speed, angle, terminal);
}

// ---- monkey and hunter: heights in time ----

export interface LateRelease {
  /** When the dart reaches the monkey's distance, s. */
  tCross: number;
  dartHeight: number;
  monkeyHeight: number;
  /** Monkey above dart at that moment, m; 0 if it let go at the shot. */
  miss: number;
}

/** Height of the dart at time t, launched from 0 towards a target at (dx, dy). */
export function dartHeight(t: number, speed: number, dx: number, dy: number, g = G_EARTH): number {
  return ((speed * dy) / Math.hypot(dx, dy)) * t - 0.5 * g * t * t;
}

/** Height of a monkey that hangs at dy and lets go `delay` seconds after the shot. */
export function monkeyHeight(t: number, dy: number, delay: number, g = G_EARTH): number {
  const falling = Math.max(0, t - delay);
  return dy - 0.5 * g * falling * falling;
}

export function lateRelease(speed: number, dx: number, dy: number, delay: number, g = G_EARTH): LateRelease {
  const tCross = Math.hypot(dx, dy) / speed;
  const dart = dartHeight(tCross, speed, dx, dy, g);
  const monkey = monkeyHeight(tCross, dy, delay, g);
  return { tCross, dartHeight: dart, monkeyHeight: monkey, miss: monkey - dart };
}
