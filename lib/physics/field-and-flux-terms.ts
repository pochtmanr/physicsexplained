/**
 * Maths of the dictionary figures for electric field, field line, electric
 * dipole, charge density and flux. SI units throughout.
 */
import { BOLTZMANN_CONSTANT, ELEMENTARY_CHARGE, EPSILON_0, K_COULOMB } from "./constants";
import type { Charge, Vec2 } from "./coulomb";
import { electricFieldAtPoint } from "./electric-field";
import { traceFieldLine } from "./field-lines";

// ── Electric field: how it falls off ────────────────────────────────────────

/** Three sources whose fields are equal, `FALLOFF_FIELD`, at `FALLOFF_NEAR` from each. */
export const FALLOFF_NEAR = 0.1; // m
export const FALLOFF_FIELD = 1000; // N/C
export const FALLOFF_CHARGE = (FALLOFF_FIELD * FALLOFF_NEAR ** 2) / K_COULOMB; // C
export const FALLOFF_LAMBDA = 2 * Math.PI * EPSILON_0 * FALLOFF_NEAR * FALLOFF_FIELD; // C/m
export const FALLOFF_SIGMA = 2 * EPSILON_0 * FALLOFF_FIELD; // C/m²

// ── Field lines of two charges ──────────────────────────────────────────────

/** Two charges on the x axis, `d` apart, centred on the origin. */
export function chargePair(q1: number, q2: number, d: number): [Charge, Charge] {
  return [
    { q: q1, x: -d / 2, y: 0 },
    { q: q2, x: d / 2, y: 0 },
  ];
}

/**
 * Point on the axis where the fields of the two charges cancel, or null when
 * there is none (equal and opposite charges, or one of them zero).
 */
export function neutralPoint(q1: number, q2: number, d: number): number | null {
  if (q1 === 0 || q2 === 0 || q1 === -q2) return null;
  const a = Math.sqrt(Math.abs(q1));
  const b = Math.sqrt(Math.abs(q2));
  // Distance from charge 1, counted towards charge 2: between like charges,
  // beyond the weaker of two unlike ones.
  const s = q1 * q2 > 0 ? (d * a) / (a + b) : (d * a) / (a - b);
  return -d / 2 + s;
}

/**
 * Electric flux through the circle that the point sweeps when it is turned
 * about the axis, times 2ε₀, up to a constant: q₁cos α₁ + q₂cos α₂. It keeps
 * one value along each field line.
 */
export function pairFluxFunction([c1, c2]: readonly [Charge, Charge], p: Vec2): number {
  const cos = (c: Charge) => (p.x - c.x) / Math.hypot(p.x - c.x, p.y);
  return c1.q * cos(c1) + c2.q * cos(c2);
}

/**
 * Directions, above the axis, in which `n` lines leave a charge so that each
 * stands for the same flux in space: evenly spaced in cos θ, not in θ.
 */
export function equalFluxAngles(n: number): number[] {
  return Array.from({ length: n }, (_, i) => Math.acos(1 - (2 * i + 1) / n));
}

export interface PairLine {
  points: Vec2[];
  /** The line joins the two charges; otherwise it runs far away. */
  joins: boolean;
  /** Points run along the field (+1) or against it (−1). */
  direction: 1 | -1;
}

/**
 * Field lines of a pair in the upper half of a plane through the axis,
 * `perUnit` for each unit of `unit` charge. Unlike charges: every line of the
 * stronger one is followed, and those that reach the weaker one are all its lines.
 */
export function pairFieldLines(
  pair: readonly [Charge, Charge],
  opts: { unit: number; perUnit: number; start: number; reach: number; step: number },
): PairLine[] {
  const [c1, c2] = pair;
  const unlike = c1.q * c2.q < 0;
  const from = unlike ? [Math.abs(c1.q) >= Math.abs(c2.q) ? 0 : 1] : [0, 1].filter((i) => pair[i].q !== 0);
  return from.flatMap((i) => {
    const source = pair[i];
    const other = pair[1 - i];
    const n = Math.round((Math.abs(source.q) / opts.unit) * opts.perUnit);
    const direction: 1 | -1 = source.q > 0 ? 1 : -1;
    // Angles are counted from the side that faces away from the other charge.
    const away = Math.sign(source.x - other.x);
    return equalFluxAngles(n).map((a) => {
      const hits = (p: Vec2) => unlike && Math.hypot(p.x - other.x, p.y - other.y) < opts.start;
      const points = traceFieldLine(
        (p) => electricFieldAtPoint(pair, p),
        { x: source.x + away * opts.start * Math.cos(a), y: opts.start * Math.sin(a) },
        direction,
        { step: opts.step, maxSteps: 6000, stop: (p) => hits(p) || Math.hypot(p.x, p.y) > opts.reach },
      );
      return { points, joins: hits(points[points.length - 1]), direction };
    });
  });
}

// ── Lines on a page and lines in space ──────────────────────────────────────

/** Lines per metre along a circle of radius `r`, for `n` lines drawn on a page. */
export const linesPerLength = (n: number, r: number): number => n / (2 * Math.PI * r);
/** Lines per square metre of a ball of radius `r`, for `n` lines in space. */
export const linesPerArea = (n: number, r: number): number => n / (4 * Math.PI * r * r);

/** `n` directions spread evenly over a sphere (a golden-angle spiral). */
export function evenDirections(n: number): [number, number, number][] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * i + 1) / n;
    const r = Math.sqrt(1 - y * y);
    return [r * Math.cos(i * golden), y, r * Math.sin(i * golden)];
  });
}

// ── A bead let go in the field of a dipole ──────────────────────────────────

export const RELEASE = {
  /** Charges of ±1 nC, 10 cm apart. */
  pair: chargePair(1e-9, -1e-9, 0.1),
  /** The bead: +1 nC, 1 mg. */
  q: 1e-9,
  m: 1e-6,
  /** Released this far from the positive charge, m. */
  distance: 0.03,
  /** Radius of the balls that stop it, m. */
  ball: 0.006,
  /** The run ends this far from the middle, m. */
  reach: 0.16,
  /** Drag over mass in the oil, 1/s: a 1 mm bead of 1 mg in oil of about 0.02 Pa·s. */
  oilDrag: 200,
} as const;

export interface PathPoint extends Vec2 {
  t: number;
  /** Velocity, m/s. */
  vx: number;
  vy: number;
}

/** Start of the run: `angle` (rad) from the line towards the other charge. */
export const releasePoint = (angle: number): Vec2 => ({
  x: RELEASE.pair[0].x + RELEASE.distance * Math.cos(angle),
  y: RELEASE.distance * Math.sin(angle),
});

const reachedMinus = (p: Vec2) => Math.hypot(p.x - RELEASE.pair[1].x, p.y) < RELEASE.ball;

/**
 * Path of the bead let go at rest. `drag` is the drag coefficient over the
 * mass, 1/s: 0 in a vacuum; large in thick oil, where the bead creeps along
 * the field. Runge–Kutta steps, shorter where the field is strong.
 */
export function releasedPath(angle: number, drag: number, reach: number = RELEASE.reach): PathPoint[] {
  const accel = (p: Vec2, vx: number, vy: number): Vec2 => {
    const e = electricFieldAtPoint(RELEASE.pair, p);
    const k = RELEASE.q / RELEASE.m;
    return { x: k * e.x - drag * vx, y: k * e.y - drag * vy };
  };
  const start = releasePoint(angle);
  let s = [start.x, start.y, 0, 0];
  let t = 0;
  const out: PathPoint[] = [{ t, x: s[0], y: s[1], vx: 0, vy: 0 }];
  const f = (y: number[]) => {
    const a = accel({ x: y[0], y: y[1] }, y[2], y[3]);
    return [y[2], y[3], a.x, a.y];
  };
  const add = (a: number[], b: number[], h: number) => a.map((v, i) => v + h * b[i]);
  for (let i = 0; i < 60000; i++) {
    const a = accel({ x: s[0], y: s[1] }, s[2], s[3]);
    const speed = Math.hypot(s[2], s[3]);
    // A step moves the bead by about half a millimetre at most, and resolves the drag.
    const h = Math.min(2e-3, 5e-4 / (speed + 1e-6), Math.sqrt(1e-3 / (Math.hypot(a.x, a.y) + 1e-6)), drag > 0 ? 0.5 / drag : 1);
    const k1 = f(s);
    const k2 = f(add(s, k1, h / 2));
    const k3 = f(add(s, k2, h / 2));
    const k4 = f(add(s, k3, h));
    s = s.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    t += h;
    out.push({ t, x: s[0], y: s[1], vx: s[2], vy: s[3] });
    if (reachedMinus({ x: s[0], y: s[1] }) || Math.hypot(s[0], s[1]) > reach) break;
  }
  return out;
}

/** The field line through the release point, to the negative charge or out of reach. */
export function releaseLine(angle: number, reach: number = RELEASE.reach): Vec2[] {
  return traceFieldLine((p) => electricFieldAtPoint(RELEASE.pair, p), releasePoint(angle), 1, {
    step: 2.5e-4,
    maxSteps: 8000,
    stop: (p) => reachedMinus(p) || Math.hypot(p.x, p.y) > reach,
  });
}

/** Shortest distance from a point to a polyline's corners. */
export const distanceToLine = (p: Vec2, points: readonly Vec2[]): number =>
  points.reduce((best, q) => Math.min(best, Math.hypot(p.x - q.x, p.y - q.y)), Infinity);

/** State of the bead at time `t`, between two stored points. */
export function pathAt(path: readonly PathPoint[], t: number): PathPoint {
  const last = path[path.length - 1];
  if (t >= last.t) return last;
  let lo = 0;
  let hi = path.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (path[mid].t <= t) lo = mid;
    else hi = mid;
  }
  const a = path[lo];
  const b = path[hi];
  const k = (t - a.t) / (b.t - a.t || 1);
  const mix = (x: number, y: number) => x + (y - x) * k;
  return { t, x: mix(a.x, b.x), y: mix(a.y, b.y), vx: mix(a.vx, b.vx), vy: mix(a.vy, b.vy) };
}

// ── Dipoles ─────────────────────────────────────────────────────────────────

/** One debye in C·m. */
export const DEBYE = 3.33564e-30;
/** Water vapour: moment in debye (ground state) and H–O–H angle, NIST CCCBDB. */
export const WATER_MOMENT_D = 1.855;
export const WATER_ANGLE = 104.48; // degrees

/** Moment of two equal bond moments that make an angle `deg` with each other. */
export const bentMoment = (bond: number, deg: number): number => 2 * bond * Math.cos((deg * Math.PI) / 360);
/** Moment of one O–H bond that gives water its total. */
export const WATER_BOND_D = WATER_MOMENT_D / bentMoment(1, WATER_ANGLE);

/** Potential energy of the dipole, zero when it stands across the field, J. */
export const dipoleEnergyInField = (p: number, e: number, theta: number): number => -p * e * Math.cos(theta);
/** pE measured against the energy kT of heat motion. */
export const alignmentRatio = (p: number, e: number, kelvin: number): number => (p * e) / (BOLTZMANN_CONSTANT * kelvin);

// ── Charge density ──────────────────────────────────────────────────────────

export const ROD = { length: 1, charge: 20e-9 } as const; // m, C

/**
 * Charge per metre of the rod at `x` from one end. `unevenness` 0 is even;
 * at 1 the ends carry twice the average and the middle half of it.
 */
export function rodDensity(x: number, unevenness: number): number {
  const u = (2 * x) / ROD.length - 1;
  return (ROD.charge / ROD.length) * (1 + (unevenness * (3 * u * u - 1)) / 2);
}

/** Charge on the rod between its start and `x`: the area under the density. */
export function rodChargeUpTo(x: number, unevenness: number): number {
  const F = (u: number) => u + (unevenness * (u ** 3 - u)) / 2;
  return (ROD.charge / 2) * (F((2 * x) / ROD.length - 1) - F(-1));
}

/** Positions of `n` equal portions of the rod's charge. */
export function rodMarks(n: number, unevenness: number): number[] {
  return Array.from({ length: n }, (_, i) => {
    const target = ((i + 0.5) / n) * ROD.charge;
    let lo = 0;
    let hi: number = ROD.length;
    for (let k = 0; k < 40; k++) {
      const mid = (lo + hi) / 2;
      if (rodChargeUpTo(mid, unevenness) < target) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  });
}

/** A charged sheet seen electron by electron. */
export const SHEET = {
  /** Side of the simulated square, µm. */
  side: 40,
  /** Average surface charge, C/m² (size only; the electrons are negative). */
  sigma: 1e-6,
} as const;
export const SHEET_ELECTRONS = Math.round((SHEET.sigma * (SHEET.side * 1e-6) ** 2) / ELEMENTARY_CHARGE);

/** Pseudo-random numbers in [0, 1), the same for the same seed (mulberry32). */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let z = a;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

/** Extra electrons at random places, µm from the middle, ordered by the smallest centred square that holds them. */
export function sheetElectrons(seed: number): { x: number; y: number; half: number }[] {
  const random = seededRandom(seed);
  return Array.from({ length: SHEET_ELECTRONS }, () => {
    const x = (random() - 0.5) * SHEET.side;
    const y = (random() - 0.5) * SHEET.side;
    return { x, y, half: Math.max(Math.abs(x), Math.abs(y)) };
  }).sort((a, b) => a.half - b.half);
}

/** How many of the ordered electrons lie in a centred square of side `side` (µm). */
export function electronsInside(electrons: readonly { half: number }[], side: number): number {
  let lo = 0;
  let hi = electrons.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (electrons[mid].half <= side / 2) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Size of the average surface charge density in a square of side `side` µm that holds `count` electrons, C/m². */
export const averageSigma = (count: number, side: number): number => (count * ELEMENTARY_CHARGE) / (side * 1e-6) ** 2;

// ── Flux ────────────────────────────────────────────────────────────────────

/** Uniform flows and fields that cross a hoop, strength in SI units. */
export const FLUX_KINDS = {
  /** A steady stream: speed, m/s → m³/s. */
  water: 0.5,
  /** Sunlight: power per area, W/m² → W. */
  sunlight: 1000,
  /** Fair-weather field of the air: V/m → V·m. */
  electric: 120,
  /** Field of the Earth: T → Wb. */
  magnetic: 5e-5,
} as const;
export type FluxKind = keyof typeof FLUX_KINDS;

/** Whether a line along x through (y, z) crosses a hoop of radius `radius` with normal (cos θ, sin θ, 0). */
export function crossesHoop(y: number, z: number, radius: number, theta: number): boolean {
  const c = Math.cos(theta);
  if (Math.abs(c) < 1e-9) return false;
  return Math.hypot(y / c, z) < radius;
}
