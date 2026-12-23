/**
 * Hard discs in a square box, moved from collision to collision, and
 * Loschmidt's reversal: let the gas spread, turn every velocity round, and
 * see whether it finds its way back.
 *
 * Between collisions the discs fly straight and every collision is elastic,
 * so the motion runs equally well backwards. It is also unstable: each
 * collision multiplies a small error in a path many times over. That is why a
 * tiny error at the reversal is enough to lose the way back.
 *
 * Lengths are in box sides, speeds in units of the root-mean-square speed.
 */

import { binEntropy } from "./irreversibility";
import { createRng, gaussian, type Rng } from "./random";

export interface Discs {
  radius: number;
  x: Float64Array;
  y: Float64Array;
  vx: Float64Array;
  vy: Float64Array;
}

/** `side`² discs on a grid in the corner cell [0, size]², with thermal speeds. */
export function discsInCorner(side: number, size: number, radius: number, rng: Rng): Discs {
  const n = side * side;
  const discs: Discs = {
    radius,
    x: new Float64Array(n),
    y: new Float64Array(n),
    vx: new Float64Array(n),
    vy: new Float64Array(n),
  };
  const gap = size / side;
  let square = 0;
  for (let i = 0; i < n; i++) {
    discs.x[i] = gap * ((i % side) + 0.5);
    discs.y[i] = gap * (Math.floor(i / side) + 0.5);
    discs.vx[i] = gaussian(rng);
    discs.vy[i] = gaussian(rng);
    square += discs.vx[i] ** 2 + discs.vy[i] ** 2;
  }
  const scale = Math.sqrt(n / square);
  for (let i = 0; i < n; i++) {
    discs.vx[i] *= scale;
    discs.vy[i] *= scale;
  }
  return discs;
}

/** Turns every velocity round, each component off by a random error of size `error`. */
export function reverseDiscs(discs: Discs, error: number, rng: Rng): Discs {
  const turn = (v: Float64Array) => v.map((c) => -c + (error > 0 ? gaussian(rng, 0, error) : 0));
  return { radius: discs.radius, x: discs.x.slice(), y: discs.y.slice(), vx: turn(discs.vx), vy: turn(discs.vy) };
}

/** Time until discs i and j touch, or Infinity. */
function pairTime(d: Discs, i: number, j: number): number {
  const dx = d.x[j] - d.x[i];
  const dy = d.y[j] - d.y[i];
  const dvx = d.vx[j] - d.vx[i];
  const dvy = d.vy[j] - d.vy[i];
  const b = dx * dvx + dy * dvy;
  if (b >= 0) return Infinity;
  const vv = dvx * dvx + dvy * dvy;
  const c = dx * dx + dy * dy - 4 * d.radius * d.radius;
  const disc = b * b - vv * c;
  if (disc < 0) return Infinity;
  return Math.max(0, c / (-b + Math.sqrt(disc)));
}

/** Time until disc i touches a wall, and which one: 0 for x, 1 for y. */
function wallTime(d: Discs, i: number): { time: number; axis: 0 | 1 } {
  const to = (p: number, v: number) =>
    v > 0 ? Math.max(0, (1 - d.radius - p) / v) : v < 0 ? Math.max(0, (d.radius - p) / v) : Infinity;
  const tx = to(d.x[i], d.vx[i]);
  const ty = to(d.y[i], d.vy[i]);
  return tx < ty ? { time: tx, axis: 0 } : { time: ty, axis: 1 };
}

/**
 * Moves a copy of the discs through `times` (rising, from 0) and records the
 * positions at each as [x0, y0, x1, y1, …]. Also returns the final state and
 * the number of collisions between discs.
 */
export function runDiscs(start: Discs, times: readonly number[]) {
  const d: Discs = {
    radius: start.radius,
    x: start.x.slice(),
    y: start.y.slice(),
    vx: start.vx.slice(),
    vy: start.vy.slice(),
  };
  const n = d.x.length;
  /** Next event of each disc: when, and with whom (-1, -2 are the walls). */
  const when = new Float64Array(n);
  const partner = new Int32Array(n);
  let now = 0;
  let collisions = 0;

  const plan = (i: number) => {
    const wall = wallTime(d, i);
    when[i] = now + wall.time;
    partner[i] = -1 - wall.axis;
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const time = now + pairTime(d, i, j);
      if (time < when[i]) {
        when[i] = time;
        partner[i] = j;
      }
      if (time < when[j]) {
        when[j] = time;
        partner[j] = i;
      }
    }
  };
  const advance = (time: number) => {
    const dt = time - now;
    for (let i = 0; i < n; i++) {
      d.x[i] += d.vx[i] * dt;
      d.y[i] += d.vy[i] * dt;
    }
    now = time;
  };

  for (let i = 0; i < n; i++) plan(i);
  const frames = times.map((time) => {
    for (;;) {
      let i = 0;
      for (let k = 1; k < n; k++) if (when[k] < when[i]) i = k;
      if (when[i] > time) break;
      advance(when[i]);
      const j = partner[i];
      if (j === -1) d.vx[i] = -d.vx[i];
      else if (j === -2) d.vy[i] = -d.vy[i];
      else {
        const nx = (d.x[j] - d.x[i]) / (2 * d.radius);
        const ny = (d.y[j] - d.y[i]) / (2 * d.radius);
        const push = (d.vx[j] - d.vx[i]) * nx + (d.vy[j] - d.vy[i]) * ny;
        d.vx[i] += push * nx;
        d.vy[i] += push * ny;
        d.vx[j] -= push * nx;
        d.vy[j] -= push * ny;
        collisions++;
      }
      // Plan again for the discs that turned and for any that expected to meet them.
      const stale = [i];
      if (j >= 0) stale.push(j);
      for (let k = 0; k < n; k++) {
        if (k !== i && k !== j && (partner[k] === i || (j >= 0 && partner[k] === j))) stale.push(k);
      }
      for (const k of stale) when[k] = Infinity;
      for (const k of stale) plan(k);
    }
    advance(time);
    const frame = new Float64Array(2 * n);
    for (let i = 0; i < n; i++) {
      frame[2 * i] = d.x[i];
      frame[2 * i + 1] = d.y[i];
    }
    return frame;
  });
  return { frames, end: d, collisions };
}

// ---- Loschmidt's experiment -------------------------------------------------

export const LOSCHMIDT = {
  /** 144 discs in one of the 16 cells of the box. */
  side: 12,
  cells: 4,
  radius: 0.004,
  seed: 1876,
  duration: 3.2,
  /** Samples per unit of time. */
  rate: 100,
} as const;

/** Entropy of the arrangement over a grid of cells, as a share of its maximum. */
export function spreadEntropy(frame: ArrayLike<number>, cells = LOSCHMIDT.cells): number {
  const counts = new Array<number>(cells * cells).fill(0);
  const cell = (p: number) => Math.min(cells - 1, Math.max(0, Math.floor(p * cells)));
  for (let i = 0; i < frame.length; i += 2) counts[cell(frame[i + 1]) * cells + cell(frame[i])]++;
  return binEntropy(counts) / Math.log(cells * cells);
}

export interface LoschmidtRun {
  frames: Float64Array[];
  /** Share of the greatest entropy at each frame. */
  entropy: number[];
  /** Index of the frame at which the velocities turn. */
  turn: number;
}

/** The gas spreads from its corner; at `turnAt` every velocity is reversed. */
export function loschmidtRun(turnAt: number, error: number): LoschmidtRun {
  const { side, cells, radius, seed, duration, rate } = LOSCHMIDT;
  const start = discsInCorner(side, 1 / cells, radius, createRng(seed));
  const total = Math.round(duration * rate);
  const turn = Math.round(turnAt * rate);
  const samples = (count: number) => Array.from({ length: count + 1 }, (_, i) => i / rate);
  const out = runDiscs(start, samples(turn));
  const back = runDiscs(reverseDiscs(out.end, error, createRng(seed + 1)), samples(total - turn));
  const frames = [...out.frames, ...back.frames.slice(1)];
  return { frames, entropy: frames.map((f) => spreadEntropy(f)), turn };
}
