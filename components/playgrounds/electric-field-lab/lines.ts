/**
 * Field lines and equipotentials of the lab, as polylines in length units.
 * Computed only when a charge moves; drawing them again costs nothing here.
 */
import type { Vec2 } from "@/lib/physics/coulomb";
import { fieldInto, potential, type Scale, type Sources } from "./physics";

/* ----------------------------------------------------------- field lines */

export type LineEnd = "charge" | "plane" | "far" | "neutral";

export interface FieldLine {
  /** Points in the direction of the field: from + towards −. */
  points: Vec2[];
  /** Real charge it leaves and real charge it reaches, or null. */
  from: number | null;
  to: number | null;
  /** What the end away from the charge it was traced from came to. */
  end: LineEnd;
}

/** A line begins this close to the middle of its charge, where the field of that charge alone matters. */
const START = 0.02;
/** It has arrived when it is this close to a charge. */
const ARRIVED = 0.04;
/** Beyond this distance a line is taken to go on for ever: far enough for long loops to come back. */
const FAR = 1000;
const STEPS_MAX = 600;

/**
 * One line from a real charge outwards at an angle, by fourth-order Runge–Kutta
 * steps of the unit field. A step is a fifth of the way to the nearest charge,
 * so the line is fine where it bends and coarse where it is straight.
 */
export function traceLine(s: Sources, index: number, angle: number): FieldLine & { arrival: number | null } {
  const { data } = s;
  const sign = Math.sign(data[3 * index + 2]);
  let x = data[3 * index] + START * Math.cos(angle);
  let y = data[3 * index + 1] + START * Math.sin(angle);
  const points: Vec2[] = [{ x: data[3 * index], y: data[3 * index + 1] }, { x, y }];
  const e = { x: 0, y: 0 };
  // Direction of travel at a point: along the field from +, against it from −.
  const unit = (px: number, py: number): boolean => {
    fieldInto(s, px, py, e);
    const size = Math.hypot(e.x, e.y);
    if (!(size > 1e-9)) return false;
    e.x *= sign / size;
    e.y *= sign / size;
    return true;
  };
  let end: LineEnd = "far";
  let reached: number | null = null;
  let arrival: number | null = null;
  for (let n = 0; n < STEPS_MAX; n++) {
    let distance = Infinity;
    let near = -1;
    for (let i = 0; i < data.length; i += 3) {
      const d = (x - data[i]) ** 2 + (y - data[i + 1]) ** 2;
      if (d < distance) {
        distance = d;
        near = i / 3;
      }
    }
    distance = Math.sqrt(distance);
    if (distance < ARRIVED && data[3 * near + 2] * sign < 0) {
      if (near < s.real) {
        reached = near;
        arrival = Math.atan2(y - data[3 * near + 1], x - data[3 * near]);
        points.push({ x: data[3 * near], y: data[3 * near + 1] });
      }
      end = "charge";
      break;
    }
    if (Math.hypot(x, y) > FAR) break;
    // Fine steps in the picture; outside it the line only has to find its way back.
    const cap = Math.abs(x) < 15 && Math.abs(y) < 15 ? 0.4 : Infinity;
    const h = Math.min(cap, 0.2 * distance);
    if (!unit(x, y)) {
      end = "neutral";
      break;
    }
    const k1 = { ...e };
    // A stage that falls inside the conductor has no field: the step then keeps the direction it had.
    const k2 = unit(x + (h / 2) * k1.x, y + (h / 2) * k1.y) ? { ...e } : k1;
    const k3 = unit(x + (h / 2) * k2.x, y + (h / 2) * k2.y) ? { ...e } : k2;
    const k4 = unit(x + h * k3.x, y + h * k3.y) ? { ...e } : k3;
    const dx = (h / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x);
    const dy = (h / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y);
    // The directions cancel at a point without field: the line has nowhere to go on to.
    if (Math.hypot(dx, dy) < 0.2 * h) {
      end = "neutral";
      break;
    }
    if (s.plane !== null && y + dy <= s.plane) {
      const share = (s.plane - y) / dy;
      points.push({ x: x + dx * share, y: s.plane });
      end = "plane";
      break;
    }
    x += dx;
    y += dy;
    points.push({ x, y });
  }
  if (sign < 0) points.reverse();
  return { points, from: sign > 0 ? index : reached, to: sign > 0 ? reached : index, end, arrival };
}

const TURN = 2 * Math.PI;
const wrap = (angle: number) => ((angle % TURN) + TURN) % TURN;

/** The middles of the gaps between the angles in use, widest gap first. */
function gapMiddles(angles: readonly number[]): number[] {
  const sorted = angles.map(wrap).sort((a, b) => a - b);
  return sorted
    .map((a, i) => {
      const width = i + 1 < sorted.length ? sorted[i + 1] - a : sorted[0] + TURN - a;
      return { width, middle: a + width / 2 };
    })
    .sort((p, q) => q.width - p.width)
    .map((gap) => gap.middle);
}

/** Lines due to a charge: proportional to its size, whatever its sign. */
export const quota = (q: number, sc: Scale): number => Math.round(Math.abs(q) * sc.linesPerUnit);

/**
 * The lines of all charges. The strongest charge sends out its lines first, at
 * equal angles; a charge that has received fewer than its due sends the rest
 * from its widest gaps. On a flat cut a weak charge can receive more than its
 * due, because equal angles in the plane are not equal shares of the flux in
 * space, and among many charges one can be left short; both are left as they
 * are, and the lab says so.
 */
export function fieldLines(s: Sources, sc: Scale): FieldLine[] {
  const lines: FieldLine[] = [];
  const used: number[][] = Array.from({ length: s.real }, () => []);
  const due = Array.from({ length: s.real }, (_, i) => quota(s.data[3 * i + 2], sc));
  const order = [...due.keys()].sort((a, b) => due[b] - due[a] || s.data[3 * b + 2] - s.data[3 * a + 2]);

  const add = (index: number, angle: number, strict: boolean): boolean => {
    let traced = traceLine(s, index, angle);
    // A line aimed exactly at a point without field stops there; a hair to the side it turns off and goes on.
    if (traced.end === "neutral") traced = traceLine(s, index, angle + 0.03);
    const { arrival, ...line } = traced;
    const other = s.data[3 * index + 2] > 0 ? line.to : line.from;
    // A line that fills a gap must not give another charge more than it is due.
    if (strict && other !== null && used[other].length >= due[other]) return false;
    lines.push(line);
    used[index].push(angle);
    if (other !== null && arrival !== null) used[other].push(arrival);
    return true;
  };

  for (const index of order) {
    const n = due[index];
    if (used[index].length === 0) {
      // Half a step off the x axis, so that no line runs straight into a charge or a neutral point beside it.
      for (let i = 0; i < n; i++) add(index, ((i + 0.5) * TURN) / n, false);
      continue;
    }
    while (used[index].length < n) {
      if (!gapMiddles(used[index]).slice(0, 4).some((angle) => add(index, angle, true))) break;
    }
  }
  return lines;
}

/* -------------------------------------------------------- equipotentials */

export interface View {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

/** The potential on a grid that covers the picture. */
export interface Grid {
  x0: number;
  y0: number;
  cell: number;
  /** Nodes across and up. */
  nx: number;
  ny: number;
  /** In units of `Scale.volts`, row by row from the bottom. */
  v: Float64Array;
}

export function potentialGrid(s: Sources, view: View, cell = 0.2): Grid {
  const nx = Math.ceil((view.x1 - view.x0) / cell) + 1;
  const ny = Math.ceil((view.y1 - view.y0) / cell) + 1;
  const v = new Float64Array(nx * ny);
  const { data } = s;
  for (let j = 0; j < ny; j++) {
    const y = view.y0 + j * cell;
    if (s.plane !== null && y <= s.plane) continue;
    for (let i = 0; i < nx; i++) {
      const x = view.x0 + i * cell;
      let sum = 0;
      for (let k = 0; k < data.length; k += 3) {
        const dx = x - data[k];
        const dy = y - data[k + 1];
        // A node on a charge gets a large value instead of an infinite one.
        sum += data[k + 2] / Math.sqrt(Math.max(dx * dx + dy * dy, 1e-6));
      }
      v[j * nx + i] = sum;
    }
  }
  return { x0: view.x0, y0: view.y0, cell, nx, ny, v };
}

/** Equipotentials are drawn up to this many steps from zero; nearer a charge they would run together. */
export const LEVELS_MAX = 12;

export interface Level {
  /** Steps from zero: −3 is three steps below. */
  n: number;
  /** Short pieces: x and y of one end, then of the other, one piece after another. */
  segments: number[];
  /** The same pieces joined end to end, so that a dash runs on along the whole curve: x and y of each point in turn. */
  curves: number[][];
}

/** Joins pieces into curves. `ends` holds, for each piece, the numbers of the two cell edges it runs between. */
function joinPieces(segments: number[], ends: number[]): number[][] {
  const at = new Map<number, number[]>();
  ends.forEach((edge, k) => {
    const list = at.get(edge);
    if (list) list.push(k);
    else at.set(edge, [k]);
  });
  const used = new Uint8Array(ends.length / 2);
  const curves: number[][] = [];
  /** Walks from one end of a piece to the far end of the last piece. */
  const walk = (from: number) => {
    const curve = [segments[2 * from], segments[2 * from + 1]];
    for (let k: number | undefined = from; k !== undefined; ) {
      used[k >> 1] = 1;
      const far: number = k ^ 1;
      curve.push(segments[2 * far], segments[2 * far + 1]);
      k = at.get(ends[far])!.find((other) => !used[other >> 1]);
    }
    curves.push(curve);
  };
  // Open curves first, from an end that no other piece shares; what is left are closed ones.
  ends.forEach((edge, k) => { if (!used[k >> 1] && at.get(edge)!.length === 1) walk(k); });
  ends.forEach((_, k) => { if (!used[k >> 1]) walk(k); });
  return curves;
}

/**
 * Equipotentials by marching squares. A crossing is first put on the edge of a
 * cell by proportion, then corrected with the potential itself, so every point
 * lies on its level to a small part of a step.
 */
export function equipotentials(s: Sources, grid: Grid, step: number): Level[] {
  const { x0, y0, cell, nx, ny, v } = grid;
  const levels = new Map<number, { segments: number[]; ends: number[] }>();

  /** Where on the edge between two nodes the level lies (false position, with the stale end halved). */
  const cross = (ax: number, ay: number, av: number, bx: number, by: number, bv: number, level: number): [number, number] => {
    let lo = 0;
    let hi = 1;
    let below = av - level;
    let above = bv - level;
    let u = below / (below - above);
    for (let i = 0; i < 12; i++) {
      const miss = potential(s, ax + (bx - ax) * u, ay + (by - ay) * u) - level;
      if (!Number.isFinite(miss) || Math.abs(miss) < 1e-3 * step) break;
      if (miss > 0 === below > 0) {
        lo = u;
        below = miss;
        above /= 2;
      } else {
        hi = u;
        above = miss;
        below /= 2;
      }
      u = lo + ((hi - lo) * below) / (below - above);
    }
    return [ax + (bx - ax) * u, ay + (by - ay) * u];
  };

  for (let j = 0; j + 1 < ny; j++) {
    const yb = y0 + j * cell;
    // Cells that reach into the conductor are left out: the plane itself is the level of zero.
    if (s.plane !== null && yb < s.plane - 1e-9) continue;
    for (let i = 0; i + 1 < nx; i++) {
      const a = v[j * nx + i];
      const b = v[j * nx + i + 1];
      const c = v[(j + 1) * nx + i + 1];
      const d = v[(j + 1) * nx + i];
      const first = Math.max(-LEVELS_MAX, Math.ceil(Math.min(a, b, c, d) / step));
      const last = Math.min(LEVELS_MAX, Math.floor(Math.max(a, b, c, d) / step));
      const xl = x0 + i * cell;
      const xr = xl + cell;
      const yt = yb + cell;
      for (let n = first; n <= last; n++) {
        const level = n * step;
        const [ia, ib, ic, id] = [a >= level, b >= level, c >= level, d >= level];
        if (ia === ib && ib === ic && ic === id) continue;
        // Each crossing with the number of its edge: even for an edge along x, odd for one along y.
        const node = 2 * (j * nx + i);
        const cuts = [
          ia !== ib ? { at: cross(xl, yb, a, xr, yb, b, level), edge: node } : null,
          ib !== ic ? { at: cross(xr, yb, b, xr, yt, c, level), edge: node + 3 } : null,
          ic !== id ? { at: cross(xr, yt, c, xl, yt, d, level), edge: node + 2 * nx } : null,
          id !== ia ? { at: cross(xl, yt, d, xl, yb, a, level), edge: node + 1 } : null,
        ].filter((p) => p !== null);
        let list = levels.get(n);
        if (!list) levels.set(n, (list = { segments: [], ends: [] }));
        const { segments, ends } = list;
        const piece = (p: (typeof cuts)[number], q: (typeof cuts)[number]) => {
          segments.push(...p.at, ...q.at);
          ends.push(p.edge, q.edge);
        };
        if (cuts.length === 2) {
          piece(cuts[0], cuts[1]);
        } else {
          // A saddle: the value in the middle says which corners belong together.
          const [bottom, side, top, other] = cuts;
          const joined = potential(s, xl + cell / 2, yb + cell / 2) >= level === ia;
          piece(bottom, joined ? side : other);
          piece(top, joined ? other : side);
        }
      }
    }
  }
  return [...levels].map(([n, { segments, ends }]) => ({ n, segments, curves: joinPieces(segments, ends) })).sort((p, q) => p.n - q.n);
}
