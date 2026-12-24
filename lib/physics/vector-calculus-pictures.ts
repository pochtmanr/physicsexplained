/**
 * Maths behind the dictionary figures for the Gaussian surface, the gradient,
 * the line integral, the divergence and Laplace's equation. SI units, no state.
 */
import { EPSILON_0, K_COULOMB } from "./constants";
import type { Vec2 } from "./coulomb";

// ── A charge off the centre of a sphere ────────────────────────────────────

/**
 * Outward part of the field (N/C) of a point charge `q` on a sphere of radius
 * `radius`. The charge is `d` from the centre; `cos` is the cosine of the
 * angle, seen from the centre, between the charge and the point of the sphere.
 */
export function sphereNormalField(q: number, radius: number, d: number, cos: number): number {
  const r2 = radius * radius + d * d - 2 * radius * d * cos;
  return (K_COULOMB * q * (radius - d * cos)) / Math.pow(r2, 1.5);
}

/**
 * Cosine at which a given share (0 to 1) of the sphere's area lies farther
 * from the charge. Equal steps of the cosine cut equal areas off a sphere
 * (Archimedes), so the relation is linear.
 */
export const shareToCos = (share: number): number => 2 * share - 1;

/** Mean of the outward field over the whole sphere, added up in `n` equal areas. */
export function meanNormalField(q: number, radius: number, d: number, n = 4000): number {
  let sum = 0;
  for (let i = 0; i < n; i++) sum += sphereNormalField(q, radius, d, shareToCos((i + 0.5) / n));
  return sum / n;
}

// ── A landscape ────────────────────────────────────────────────────────────

/** Round-topped hills: height, centre and the two widths, all in metres. */
const HILLS = [
  { h: 100, x: -170, y: 40, a: 190, b: 130 },
  { h: 60, x: 240, y: -70, a: 140, b: 140 },
] as const;

/** Height of the ground, m, at x metres east and y metres north. */
export function landHeight(p: Vec2): number {
  return HILLS.reduce((sum, k) => sum + k.h * Math.exp(-(((p.x - k.x) / k.a) ** 2 + ((p.y - k.y) / k.b) ** 2) / 2), 0);
}

/** Gradient of the height: metres up per metre along, east and north parts. */
export function landGradient(p: Vec2): Vec2 {
  let x = 0;
  let y = 0;
  for (const k of HILLS) {
    const h = k.h * Math.exp(-(((p.x - k.x) / k.a) ** 2 + ((p.y - k.y) / k.b) ** 2) / 2);
    x -= (h * (p.x - k.x)) / (k.a * k.a);
    y -= (h * (p.y - k.y)) / (k.b * k.b);
  }
  return { x, y };
}

/** Rate of change along a direction (radians, anticlockwise from x): g · û. */
export const slopeAlong = (g: Vec2, angle: number): number => g.x * Math.cos(angle) + g.y * Math.sin(angle);

// ── Work along a path ──────────────────────────────────────────────────────

export type WorkField = "uniform" | "whirl";
export type WorkPath = "straight" | "over" | "under";

/** Half the distance between the two ends, m: the path runs from (−2, 0) to (2, 0). */
export const PATH_HALF = 2;
const UNIFORM: Vec2 = { x: 2, y: 1 };
/** Strength of the whirl, newtons for each metre from the centre. */
const WHIRL = 1;

/** Force in newtons: the same everywhere, or turning anticlockwise round the origin. */
export function workForce(field: WorkField, p: Vec2): Vec2 {
  return field === "uniform" ? UNIFORM : { x: -WHIRL * p.y, y: WHIRL * p.x };
}

/** Point of the path at a fraction s of its length. */
export function workPathPoint(path: WorkPath, s: number): Vec2 {
  if (path === "straight") return { x: PATH_HALF * (2 * s - 1), y: 0 };
  const a = Math.PI * (1 - s);
  return { x: PATH_HALF * Math.cos(a), y: PATH_HALF * Math.sin(a) * (path === "over" ? 1 : -1) };
}

export interface WorkStep {
  from: Vec2;
  to: Vec2;
  /** Length of the straight step, m. */
  length: number;
  /** Force at the middle of the step, N, and its part along the step. */
  force: Vec2;
  along: number;
  /** Work of this step and of all the steps so far, J. */
  work: number;
  total: number;
}

/** The path cut into `n` straight steps, with the work of each. */
export function workSteps(field: WorkField, path: WorkPath, n: number): WorkStep[] {
  const steps: WorkStep[] = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    const from = workPathPoint(path, i / n);
    const to = workPathPoint(path, (i + 1) / n);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy);
    const force = workForce(field, { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });
    const work = force.x * dx + force.y * dy;
    total += work;
    steps.push({ from, to, length, force, along: work / length, work, total });
  }
  return steps;
}

/** The line integral itself, J: the limit of ever shorter steps. */
export function workExact(field: WorkField, path: WorkPath): number {
  if (field === "uniform") return UNIFORM.x * 2 * PATH_HALF;
  return path === "straight" ? 0 : (path === "over" ? -1 : 1) * WHIRL * Math.PI * PATH_HALF ** 2;
}

// ── Flow through a box ─────────────────────────────────────────────────────

export type FlowKind = "cloud" | "stream" | "whirl";

/** Radius of the round cloud in which air is released, m. */
export const CLOUD_RADIUS = 1;
/** New air in the cloud: cubic metres each second in every cubic metre. */
export const CLOUD_RATE = 1;
const STREAM_SPEED = 0.4;
const WHIRL_RATE = 0.4;

/** Velocity of the air, m/s; the same at every depth into the page. */
export function flowVelocity(kind: FlowKind, p: Vec2): Vec2 {
  if (kind === "stream") return { x: STREAM_SPEED, y: 0 };
  if (kind === "whirl") return { x: -WHIRL_RATE * p.y, y: WHIRL_RATE * p.x };
  const r2 = Math.max(p.x * p.x + p.y * p.y, CLOUD_RADIUS ** 2);
  const k = (CLOUD_RATE / 2) * (CLOUD_RADIUS ** 2 / r2);
  return { x: k * p.x, y: k * p.y };
}

/** Divergence of that flow at a point, 1/s. */
export function flowDivergence(kind: FlowKind, p: Vec2): number {
  return kind === "cloud" && Math.hypot(p.x, p.y) < CLOUD_RADIUS ? CLOUD_RATE : 0;
}

/**
 * Air leaving a square box of side `side` around `c` through each side, m²/s
 * (m³/s for each metre of depth). Order: +x, +y, −x, −y. Inward is negative.
 */
export function boxOutflow(kind: FlowKind, c: Vec2, side: number, n = 400): [number, number, number, number] {
  const h = side / 2;
  const out: [number, number, number, number] = [0, 0, 0, 0];
  const w = side / n;
  for (let i = 0; i < n; i++) {
    const s = -h + (i + 0.5) * w;
    out[0] += flowVelocity(kind, { x: c.x + h, y: c.y + s }).x * w;
    out[1] += flowVelocity(kind, { x: c.x + s, y: c.y + h }).y * w;
    out[2] -= flowVelocity(kind, { x: c.x - h, y: c.y + s }).x * w;
    out[3] -= flowVelocity(kind, { x: c.x + s, y: c.y - h }).y * w;
  }
  return out;
}

// ── Two flat layers of charge ──────────────────────────────────────────────

/** Thickness of each layer, m. They touch at x = 0 and are very wide. */
export const LAYER = 0.01;

/** Charge density (C/m³) at x: `first` in −LAYER…0, `second` in 0…LAYER. */
export function layerDensity(x: number, first: number, second: number): number {
  if (x < -LAYER || x > LAYER) return 0;
  return x < 0 ? first : second;
}

/**
 * Field (V/m) across the layers, positive towards +x: the charge behind x
 * pushes forward and the charge ahead pushes back, each with σ/(2ε₀).
 */
export function layerField(x: number, first: number, second: number): number {
  const behind = first * Math.min(LAYER, Math.max(0, x + LAYER)) + second * Math.min(LAYER, Math.max(0, x));
  const total = (first + second) * LAYER;
  return (2 * behind - total) / (2 * EPSILON_0);
}

// ── Relaxation on a grid ───────────────────────────────────────────────────

export type GridSetup = "side" | "core";
/** Points along each edge of the square grid, walls included. */
export const GRID_N = 9;
const HOT = 100;

/** Points whose potential is held, V; null where it is free. Row 0 is the top. */
export function gridFixed(setup: GridSetup): (number | null)[] {
  const mid = (GRID_N - 1) / 2;
  return Array.from({ length: GRID_N * GRID_N }, (_, k) => {
    const i = k % GRID_N;
    const j = Math.floor(k / GRID_N);
    if (setup === "core" && i === mid && j === mid) return HOT;
    const wall = i === 0 || j === 0 || i === GRID_N - 1 || j === GRID_N - 1;
    if (!wall) return null;
    return setup === "side" && j === 0 && i > 0 && i < GRID_N - 1 ? HOT : 0;
  });
}

/** Mean of the four neighbours of point k (not on a wall). */
export const neighbourMean = (v: readonly number[], k: number): number =>
  (v[k - 1] + v[k + 1] + v[k - GRID_N] + v[k + GRID_N]) / 4;

/**
 * The grid after 0, 1, …, `sweeps` sweeps. It starts at 0 V in every free
 * point; in a sweep each becomes the mean its four neighbours had before.
 */
export function relaxGrid(setup: GridSetup, sweeps: number): number[][] {
  const fixed = gridFixed(setup);
  let v = fixed.map((f) => f ?? 0);
  const history = [v];
  for (let s = 0; s < sweeps; s++) {
    const last = v;
    v = last.map((value, k) => (fixed[k] === null ? neighbourMean(last, k) : value));
    history.push(v);
  }
  return history;
}

// ── The mean round a circle ────────────────────────────────────────────────

/** A long straight line of charge seen end on: λ in C/m. */
export interface LineCharge {
  lambda: number;
  x: number;
  y: number;
}

/**
 * Potential (V) of parallel line charges whose λ add up to zero, so that it
 * goes to zero far away: −2k Σ λ ln r.
 */
export function linePotential(lines: readonly LineCharge[], p: Vec2): number {
  return lines.reduce((v, s) => v - 2 * K_COULOMB * s.lambda * Math.log(Math.hypot(p.x - s.x, p.y - s.y)), 0);
}

/**
 * Mean of that potential round a circle. A line outside counts from the
 * centre, one inside as if it were `radius` away (exact).
 */
export function circleMean(lines: readonly LineCharge[], c: Vec2, radius: number): number {
  return lines.reduce(
    (v, s) => v - 2 * K_COULOMB * s.lambda * Math.log(Math.max(radius, Math.hypot(c.x - s.x, c.y - s.y))),
    0,
  );
}
