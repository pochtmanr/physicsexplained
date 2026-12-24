import type { Vec2 } from "./coulomb";

export interface TraceOptions {
  /** Arc length of one step, in the field's length unit. */
  step: number;
  /** Most steps taken. */
  maxSteps: number;
  /** Stop when this returns true for the newest point (left the view, hit a conductor). */
  stop: (p: Vec2) => boolean;
}

/**
 * A field line: the curve whose tangent is everywhere along the field.
 * Traced from `start` along the field (`direction` 1) or against it (−1),
 * with midpoint (second-order) steps of fixed length, so the shape does not
 * depend on how strong the field is.
 */
export function traceFieldLine(
  field: (p: Vec2) => Vec2,
  start: Vec2,
  direction: 1 | -1,
  opts: TraceOptions,
): Vec2[] {
  const unit = (p: Vec2): Vec2 | null => {
    const e = field(p);
    const m = Math.hypot(e.x, e.y);
    return m > 0 && Number.isFinite(m) ? { x: (direction * e.x) / m, y: (direction * e.y) / m } : null;
  };
  const points: Vec2[] = [start];
  let p = start;
  for (let i = 0; i < opts.maxSteps; i++) {
    const d1 = unit(p);
    if (!d1) break;
    const mid = { x: p.x + (d1.x * opts.step) / 2, y: p.y + (d1.y * opts.step) / 2 };
    const d2 = unit(mid);
    if (!d2) break;
    p = { x: p.x + d2.x * opts.step, y: p.y + d2.y * opts.step };
    points.push(p);
    if (opts.stop(p)) break;
  }
  return points;
}

/** The point a share `f` (0–1) of the way along a polyline, and the direction there. */
export function alongPolyline(points: readonly Vec2[], f: number): { at: Vec2; dir: Vec2 } | null {
  if (points.length < 2) return null;
  const lengths: number[] = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
  }
  const target = Math.min(Math.max(f, 0), 1) * lengths[lengths.length - 1];
  let i = 1;
  while (i < points.length - 1 && lengths[i] < target) i++;
  const a = points[i - 1];
  const b = points[i];
  const seg = lengths[i] - lengths[i - 1] || 1;
  const k = (target - lengths[i - 1]) / seg;
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { at: { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }, dir: { x: (b.x - a.x) / len, y: (b.y - a.y) / len } };
}

/**
 * The part of a line, from its start, up to where it first leaves the box
 * |x| ≤ halfW, |y| ≤ halfH. The whole line when it never does.
 */
export function visiblePrefix(points: readonly Vec2[], halfW: number, halfH: number): readonly Vec2[] {
  const out = points.findIndex((p) => Math.abs(p.x) > halfW || Math.abs(p.y) > halfH);
  return out < 0 ? points : points.slice(0, out);
}
