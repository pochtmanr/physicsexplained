/**
 * FIG.17b and the section on transport: how far a molecule gets between two
 * collisions, and what that means for the viscosity of a gas.
 *
 * The figure follows hard discs in a flat window whose opposite edges are
 * joined: what leaves at one edge comes in at the other, so there are no walls
 * and the gas is the same everywhere. (hard-discs.ts keeps its discs in a box
 * with walls, which would shorten the free paths near them.)
 *
 * Lengths in the run are nanometres, times picoseconds.
 */
import { BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { SPECIES } from "./kinetic-pressure";
import { createRng, gaussian } from "./random";

// ---- Formulas ----------------------------------------------------------------

/** Diameter of a nitrogen molecule as a hard sphere, m, and one atmosphere, Pa. */
export const NITROGEN_DIAMETER = 0.37e-9;
export const ATMOSPHERE = 101325;

/** Molecules per cubic metre, P/k_B T. */
export const numberDensity = (pressure: number, kelvin: number): number => pressure / (BOLTZMANN_CONSTANT * kelvin);

/** Mean free path of a gas of hard spheres, λ = 1/(√2 π d² n), m. */
export const meanFreePath = (diameter: number, density: number): number =>
  1 / (Math.SQRT2 * Math.PI * diameter ** 2 * density);

/**
 * The same for discs in a plane, λ = 1/(2√2 d n), with n per area: a moving
 * disc sweeps a strip 2d wide, not a tube of cross-section πd². Holds for a
 * thin gas; at the greatest crowding of the figure paths are about a tenth shorter.
 */
export const flatMeanFreePath = (diameter: number, density: number): number =>
  1 / (2 * Math.SQRT2 * diameter * density);

/** Viscosity from the simple theory, η = ⅓ ρ v̄ λ, Pa·s. */
export const simpleViscosity = (massDensity: number, meanSpeed: number, path: number): number =>
  (massDensity * meanSpeed * path) / 3;

// ---- The run -----------------------------------------------------------------

export const FREE_PATH = {
  /** The window, nm. */
  width: 40,
  height: 25,
  minCount: 40,
  maxCount: 120,
  /** Diameters, nm. */
  minDiameter: 0.25,
  maxDiameter: 0.8,
  /** ps */
  duration: 800,
  /** Pictures per ps. */
  rate: 2,
  kelvin: 300,
  seed: 1858,
} as const;

export interface PathPoint {
  x: number;
  y: number;
  time: number;
}

export interface FreePathRun {
  count: number;
  diameter: number;
  /** Positions [x0, y0, x1, …] every 1/rate ps, not wrapped back into the window. */
  frames: Float32Array[];
  /** The followed molecule: its start and every place where it was hit. */
  corners: PathPoint[];
  /** Distance the followed molecule has covered up to each corner, nm. */
  cornerDistance: number[];
  /** Speed of the followed molecule after each corner, nm/ps. */
  cornerSpeed: number[];
  /** Up to each picture: collisions of all molecules, and the distance all of them covered, nm. */
  collisions: number[];
  distance: number[];
}

/** Puts a coordinate back into a window of size `side`. */
export const wrap = (p: number, side: number): number => ((p % side) + side) % side;

/** Follows `count` discs through the whole run. The same setting always gives the same run. */
export function freePathRun(count: number, diameter: number): FreePathRun {
  const { width: W, height: H, duration, rate, kelvin, seed } = FREE_PATH;
  const rng = createRng(seed);
  const x = new Float64Array(count);
  const y = new Float64Array(count);
  const vx = new Float64Array(count);
  const vy = new Float64Array(count);
  const nearest = (d: number, side: number) => d - side * Math.round(d / side);

  // Places without overlap, the followed molecule in the middle.
  x[0] = W / 2;
  y[0] = H / 2;
  for (let i = 1; i < count; i++) {
    for (;;) {
      x[i] = W * rng();
      y[i] = H * rng();
      let free = true;
      for (let j = 0; j < i && free; j++) {
        free = Math.hypot(nearest(x[i] - x[j], W), nearest(y[i] - y[j], H)) > diameter * 1.01;
      }
      if (free) break;
    }
  }
  // Thermal velocities of nitrogen, with no drift and exactly k_B T of energy per molecule.
  for (const v of [vx, vy]) {
    let mean = 0;
    for (let i = 0; i < count; i++) mean += (v[i] = gaussian(rng)) / count;
    for (let i = 0; i < count; i++) v[i] -= mean;
  }
  let square = 0;
  for (let i = 0; i < count; i++) square += vx[i] ** 2 + vy[i] ** 2;
  const mass = SPECIES.find((s) => s.name === "N₂")!.mass;
  const scale = (Math.sqrt((BOLTZMANN_CONSTANT * kelvin) / mass) / 1000) * Math.sqrt((2 * count) / square);
  for (let i = 0; i < count; i++) {
    vx[i] *= scale;
    vy[i] *= scale;
  }

  const when = new Float64Array(count);
  const partner = new Int32Array(count);
  let now = 0;
  let hits = 0;
  let covered = 0;
  /** Plans hold until here; nothing can cross more than one window by then. */
  let horizon = 0;

  /** Earliest touch of i and j within the horizon, over the copies of j in the neighbouring windows. */
  const touch = (i: number, j: number): number => {
    const ux = vx[j] - vx[i];
    const uy = vy[j] - vy[i];
    const uu = ux * ux + uy * uy;
    if (uu === 0) return Infinity;
    const dx0 = nearest(x[j] - x[i], W);
    const dy0 = nearest(y[j] - y[i], H);
    let best = Infinity;
    for (let a = -1; a <= 1; a++) {
      for (let b = -1; b <= 1; b++) {
        const dx = dx0 + a * W;
        const dy = dy0 + b * H;
        const s = dx * ux + dy * uy;
        if (s >= 0) continue;
        const c = dx * dx + dy * dy - diameter * diameter;
        const root = s * s - uu * c;
        if (root < 0) continue;
        best = Math.min(best, Math.max(0, c / (-s + Math.sqrt(root))));
      }
    }
    return now + best;
  };
  const plan = (i: number) => {
    when[i] = Infinity;
    partner[i] = -1;
    for (let j = 0; j < count; j++) {
      if (j === i) continue;
      const time = touch(i, j);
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
  const planAll = () => {
    let fastest = 0;
    for (let i = 0; i < count; i++) fastest = Math.max(fastest, Math.hypot(vx[i], vy[i]));
    horizon = now + H / (2 * fastest);
    when.fill(Infinity);
    for (let i = 0; i < count; i++) plan(i);
  };
  const advance = (time: number) => {
    const dt = time - now;
    for (let i = 0; i < count; i++) {
      x[i] += vx[i] * dt;
      y[i] += vy[i] * dt;
      covered += Math.hypot(vx[i], vy[i]) * dt;
    }
    now = time;
  };

  const corners: PathPoint[] = [{ x: x[0], y: y[0], time: 0 }];
  const cornerDistance = [0];
  const cornerSpeed = [Math.hypot(vx[0], vy[0])];
  const frames: Float32Array[] = [];
  const collisions: number[] = [];
  const distance: number[] = [];

  planAll();
  for (let f = 0; f <= duration * rate; f++) {
    const time = f / rate;
    for (;;) {
      let i = 0;
      for (let k = 1; k < count; k++) if (when[k] < when[i]) i = k;
      if (Math.min(when[i], horizon) > time) break;
      if (when[i] > horizon) {
        advance(horizon);
        planAll();
        continue;
      }
      advance(when[i]);
      const j = partner[i];
      const dx = nearest(x[j] - x[i], W);
      const dy = nearest(y[j] - y[i], H);
      const d = Math.hypot(dx, dy);
      const push = ((vx[j] - vx[i]) * dx + (vy[j] - vy[i]) * dy) / d;
      vx[i] += (push * dx) / d;
      vy[i] += (push * dy) / d;
      vx[j] -= (push * dx) / d;
      vy[j] -= (push * dy) / d;
      hits++;
      if (i === 0 || j === 0) {
        const last = corners[corners.length - 1];
        cornerDistance.push(cornerDistance[cornerDistance.length - 1] + Math.hypot(x[0] - last.x, y[0] - last.y));
        cornerSpeed.push(Math.hypot(vx[0], vy[0]));
        corners.push({ x: x[0], y: y[0], time: now });
      }
      const stale = [i, j];
      for (let k = 0; k < count; k++) {
        if (k !== i && k !== j && (partner[k] === i || partner[k] === j)) stale.push(k);
      }
      for (const k of stale) when[k] = Infinity;
      for (const k of stale) plan(k);
    }
    advance(time);
    const frame = new Float32Array(2 * count);
    for (let i = 0; i < count; i++) {
      frame[2 * i] = x[i];
      frame[2 * i + 1] = y[i];
    }
    frames.push(frame);
    collisions.push(hits);
    distance.push(covered);
  }
  return { count, diameter, frames, corners, cornerDistance, cornerSpeed, collisions, distance };
}

/** Number of collisions the followed molecule has had by `time`. */
export function hitsBy(run: FreePathRun, time: number): number {
  let n = 0;
  while (n + 1 < run.corners.length && run.corners[n + 1].time <= time) n++;
  return n;
}

/** Distance the followed molecule has covered by `time`, nm. */
export function distanceBy(run: FreePathRun, time: number): number {
  const n = hitsBy(run, time);
  return run.cornerDistance[n] + run.cornerSpeed[n] * (time - run.corners[n].time);
}

/** Mean path of the followed molecule and of all molecules by `time`, nm; NaN before a collision. */
export function measuredPaths(run: FreePathRun, time: number): { one: number; all: number } {
  const hits = hitsBy(run, time);
  const f = Math.min(run.frames.length - 1, Math.floor(time * FREE_PATH.rate + 1e-9));
  // Every collision ends a path of two molecules.
  const ends = 2 * run.collisions[f];
  return {
    one: hits > 0 ? distanceBy(run, time) / hits : NaN,
    all: ends > 0 ? run.distance[f] / ends : NaN,
  };
}

/** What the formula for discs in a plane gives for this window, nm. */
export const expectedPath = (count: number, diameter: number): number =>
  flatMeanFreePath(diameter, count / (FREE_PATH.width * FREE_PATH.height));
