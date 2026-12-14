/**
 * Straight rays inside a mirror shaped like an ellipse or a parabola.
 *
 * Ellipse: x²/a² + y²/b² = 1, centred on the origin, foci at (∓ae, 0).
 * Parabola: y² = 4fx, vertex at the origin, opening along +x, focus at (f, 0).
 * Lengths are in metres.
 */

import { solveKepler } from "./kepler";

export interface Vec {
  x: number;
  y: number;
}

export type Mirror =
  | { kind: "ellipse"; a: number; e: number }
  /** `rim` is half the opening: the mirror covers |y| ≤ rim. */
  | { kind: "parabola"; f: number; rim: number };

/** Focus the lamp belongs at: the left one of an ellipse, the only one of a parabola. */
export function lampFocus(m: Mirror): Vec {
  return { x: m.kind === "ellipse" ? -m.a * m.e : m.f, y: 0 };
}

/** Coefficients of A s² + B s + C = 0 for the ray p + s·d meeting the mirror. */
function quadratic(m: Mirror, p: Vec, d: Vec): [number, number, number] {
  if (m.kind === "ellipse") {
    const b2 = m.a * m.a * (1 - m.e * m.e);
    const a2 = m.a * m.a;
    return [
      (d.x * d.x) / a2 + (d.y * d.y) / b2,
      2 * ((p.x * d.x) / a2 + (p.y * d.y) / b2),
      (p.x * p.x) / a2 + (p.y * p.y) / b2 - 1,
    ];
  }
  return [d.y * d.y, 2 * p.y * d.y - 4 * m.f * d.x, p.y * p.y - 4 * m.f * p.x];
}

/** Distance along a unit direction from p to the mirror, or null if it escapes. */
export function distanceToMirror(m: Mirror, p: Vec, d: Vec): number | null {
  const [A, B, C] = quadratic(m, p, d);
  const roots: number[] = [];
  if (Math.abs(A) < 1e-12) {
    if (Math.abs(B) > 1e-12) roots.push(-C / B);
  } else {
    const disc = B * B - 4 * A * C;
    if (disc < 0) return null;
    const q = Math.sqrt(disc);
    roots.push((-B - q) / (2 * A), (-B + q) / (2 * A));
  }
  // Skip the point the ray has just left.
  const s = roots.filter((r) => r > 1e-7).sort((u, v) => u - v)[0];
  if (s === undefined) return null;
  if (m.kind === "parabola" && Math.abs(p.y + s * d.y) > m.rim + 1e-9) return null;
  return s;
}

/** Mirror reflection of direction d at a point of the mirror. */
export function reflect(m: Mirror, at: Vec, d: Vec): Vec {
  let nx: number;
  let ny: number;
  if (m.kind === "ellipse") {
    nx = at.x / (m.a * m.a);
    ny = at.y / (m.a * m.a * (1 - m.e * m.e));
  } else {
    nx = -4 * m.f;
    ny = 2 * at.y;
  }
  const n = Math.hypot(nx, ny);
  const dot = (d.x * nx + d.y * ny) / n;
  return { x: d.x - (2 * dot * nx) / n, y: d.y - (2 * dot * ny) / n };
}

/** Corners of the path of a pulse that has gone a distance `length`, start and end included. */
export function tracePath(m: Mirror, from: Vec, direction: Vec, length: number): Vec[] {
  const points: Vec[] = [from];
  let p = from;
  let d = direction;
  let left = length;
  for (let bounce = 0; bounce < 20; bounce++) {
    const s = distanceToMirror(m, p, d);
    const step = s === null ? left : Math.min(s, left);
    p = { x: p.x + step * d.x, y: p.y + step * d.y };
    points.push(p);
    left -= step;
    if (s === null || left <= 1e-12) break;
    d = reflect(m, p, d);
  }
  return points;
}

/**
 * Unit directions of `count` rays leaving the lamp: evenly all round in an
 * ellipse, evenly over the mirror's opening in a parabola.
 */
export function rayDirections(m: Mirror, lamp: Vec, count: number): Vec[] {
  let start = 0;
  let span = 2 * Math.PI;
  if (m.kind === "parabola") {
    const edge = Math.atan2(m.rim, (m.rim * m.rim) / (4 * m.f) - lamp.x);
    start = edge;
    span = 2 * Math.PI - 2 * edge;
  }
  return Array.from({ length: count }, (_, i) => {
    const angle = start + ((i + 0.5) / count) * span;
    return { x: Math.cos(angle), y: Math.sin(angle) };
  });
}

/** The straight piece a ray follows after its first bounce, or null if it never hits. */
function afterFirstBounce(m: Mirror, lamp: Vec, d: Vec) {
  const s = distanceToMirror(m, lamp, d);
  if (s === null) return null;
  const at = { x: lamp.x + s * d.x, y: lamp.y + s * d.y };
  const out = reflect(m, at, d);
  return { at, out, length: distanceToMirror(m, at, out) ?? Infinity };
}

/** Ellipse: the farthest that any of the reflected rays passes from the other focus, m. */
export function largestMiss(m: Mirror, lamp: Vec, rays: readonly Vec[]): number {
  const target = { x: -lampFocus(m).x, y: 0 };
  return Math.max(
    ...rays.map((d) => {
      const ray = afterFirstBounce(m, lamp, d);
      if (!ray) return 0;
      const tx = target.x - ray.at.x;
      const ty = target.y - ray.at.y;
      const s = Math.min(Math.max(tx * ray.out.x + ty * ray.out.y, 0), ray.length);
      return Math.hypot(tx - s * ray.out.x, ty - s * ray.out.y);
    }),
  );
}

/** Parabola: the largest angle between a reflected ray and the axis, rad. */
export function largestTilt(m: Mirror, lamp: Vec, rays: readonly Vec[]): number {
  return Math.max(
    ...rays.map((d) => {
      const ray = afterFirstBounce(m, lamp, d);
      return ray ? Math.abs(Math.atan2(ray.out.y, ray.out.x)) : 0;
    }),
  );
}

// ---- Orbits: the two foci of a planet's ellipse ----

export interface FocalOrbit {
  /** Least and greatest distance from the Sun, million km. */
  nearest: number;
  farthest: number;
  /** One trip round the Sun, days. */
  period: number;
}

export interface FocalState {
  /** Place from the centre of the ellipse in units of a, nearest point at +x. */
  x: number;
  y: number;
  /** Distance from the Sun and from the empty focus, million km. */
  fromSun: number;
  fromEmpty: number;
  /** Rate of turning seen from each focus, with the mean rate 2π/T as 1. */
  turnSun: number;
  turnEmpty: number;
}

/** Semi-major axis and eccentricity from the two extreme distances. */
export function orbitShape(o: FocalOrbit): { a: number; e: number } {
  return {
    a: (o.nearest + o.farthest) / 2,
    e: (o.farthest - o.nearest) / (o.farthest + o.nearest),
  };
}

/**
 * State a fraction `f` of a period after the nearest point. Kepler's second
 * law gives r²θ' = nab about the Sun. Both focal lines make the same angle
 * with the tangent, so the velocity has the same part across each of them and
 * the rate about the empty focus is nab/(r·r').
 */
export function focalState(o: FocalOrbit, f: number): FocalState {
  const { a, e } = orbitShape(o);
  const E = solveKepler(2 * Math.PI * f, e);
  const flat = Math.sqrt(1 - e * e);
  const near = 1 - e * Math.cos(E);
  const far = 1 + e * Math.cos(E);
  return {
    x: Math.cos(E),
    y: flat * Math.sin(E),
    fromSun: a * near,
    fromEmpty: a * far,
    turnSun: flat / (near * near),
    turnEmpty: flat / (near * far),
  };
}
