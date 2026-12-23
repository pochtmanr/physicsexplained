/**
 * Ampère's law on loops you can draw: the running sum of B · dℓ along a
 * closed path beside a long straight wire, and the field of round conductors
 * (solid wire, tube, coaxial cable) from the current a circle encloses.
 *
 * Axes: x across, y up, metres, seen with positive current coming out of the
 * page. Paths run counter-clockwise, so the right-hand rule makes positive
 * current positive.
 */

import { MU_0 } from "@/lib/physics/constants";

export interface Point {
  x: number;
  y: number;
}

export type LoopShape = "circle" | "square" | "blob";
export const LOOP_SHAPES: readonly LoopShape[] = ["circle", "square", "blob"];

/** Points on a closed loop of half-width `size` centred at (cx, 0), counter-clockwise from its far side. */
export function loopPoints(shape: LoopShape, size: number, cx: number, n = 720): Point[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const r =
      shape === "circle"
        ? size
        : shape === "square"
          ? size / Math.max(Math.abs(c), Math.abs(s))
          : size * (1 + 0.18 * Math.cos(3 * a) + 0.07 * Math.sin(5 * a));
    return { x: cx + r * c, y: r * s };
  });
}

/** Field of a long straight wire at the origin carrying `current`, tesla. */
export function wireFieldAt(current: number, p: Point): Point {
  const r2 = p.x * p.x + p.y * p.y;
  const k = (MU_0 * current) / (2 * Math.PI * r2);
  return { x: -k * p.y, y: k * p.x };
}

export interface Walk {
  /** Distance walked at each corner, m; the last entry is the whole length. */
  distance: number[];
  /** Sum of B · dℓ up to each corner, T·m; the last entry is the circulation. */
  sum: number[];
}

/**
 * The walk once around `points`. Along a straight piece the integral of
 * B · dℓ is exactly μ₀I/2π times the angle that piece spans as seen from the
 * wire, so the sum has no error from the step size.
 */
export function walkLoop(points: readonly Point[], current: number): Walk {
  const distance = [0];
  const sum = [0];
  const k = (MU_0 * current) / (2 * Math.PI);
  points.forEach((p, i) => {
    const q = points[(i + 1) % points.length]!;
    const turned = Math.atan2(p.x * q.y - p.y * q.x, p.x * q.x + p.y * q.y);
    distance.push(distance[i]! + Math.hypot(q.x - p.x, q.y - p.y));
    sum.push(sum[i]! + k * turned);
  });
  return { distance, sum };
}

/** Where the walker is after a fraction `f` of the loop, with the direction of travel and the sum so far. */
export function walkerAt(points: readonly Point[], walk: Walk, f: number) {
  const n = points.length;
  const target = Math.min(1, Math.max(0, f)) * walk.distance[n]!;
  let i = 0;
  while (i < n - 1 && walk.distance[i + 1]! < target) i++;
  const p = points[i]!;
  const q = points[(i + 1) % n]!;
  const length = walk.distance[i + 1]! - walk.distance[i]!;
  const g = (target - walk.distance[i]!) / length;
  return {
    point: { x: p.x + g * (q.x - p.x), y: p.y + g * (q.y - p.y) },
    direction: { x: (q.x - p.x) / length, y: (q.y - p.y) / length },
    sum: walk.sum[i]! + g * (walk.sum[i + 1]! - walk.sum[i]!),
  };
}

/** Current through the loop, from how many times the walk winds around the wire. */
export function enclosedByWalk(walk: Walk, current: number): number {
  if (current === 0) return 0;
  const turns = Math.round(walk.sum[walk.sum.length - 1]! / (MU_0 * current));
  return turns === 0 ? 0 : turns * current;
}

/** A ring of metal between two radii, m, carrying `share` of the current. A solid wire has inner = 0. */
export interface Conductor {
  inner: number;
  outer: number;
  share: 1 | -1;
}

export type RoundConductor = "wire" | "tube" | "coax";
export const ROUND_CONDUCTORS: Readonly<Record<RoundConductor, readonly Conductor[]>> = {
  wire: [{ inner: 0, outer: 0.004, share: 1 }],
  tube: [{ inner: 0.003, outer: 0.004, share: 1 }],
  coax: [
    { inner: 0, outer: 0.001, share: 1 },
    { inner: 0.004, outer: 0.005, share: -1 },
  ],
};

/** Current inside a circle of radius r, spread evenly over each conductor's cross-section. */
export function enclosedCurrent(conductors: readonly Conductor[], current: number, r: number): number {
  return conductors.reduce((total, { inner, outer, share }) => {
    const part = (r * r - inner * inner) / (outer * outer - inner * inner);
    return total + share * current * Math.min(1, Math.max(0, part));
  }, 0);
}

/** Field at distance r from the axis, tesla: B · 2πr = μ₀ · I_enclosed. Zero on the axis itself. */
export function roundConductorField(conductors: readonly Conductor[], current: number, r: number): number {
  if (r <= 0) return 0;
  return (MU_0 * enclosedCurrent(conductors, current, r)) / (2 * Math.PI * r);
}

/** The strongest field anywhere, tesla. It is at the outer surface of the inner conductor. */
export function peakField(conductors: readonly Conductor[], current: number): number {
  return roundConductorField(conductors, current, conductors[0]!.outer);
}
