/**
 * Models behind the figures of FIG.12 (entropy as heat over temperature).
 * Volumes in litres, temperatures in kelvins, entropies in J/K.
 */
import { R_GAS, dsIsothermal, freeExpansionDs } from "./entropy";
import { engineLedger, type EngineLedger } from "./entropy-ledger";
import { createRng, uniform } from "./random";

/** The branch's standard engine: 1000 J between 600 K and 300 K. */
export const STANDARD_ENGINE = { heat: 1000, tHot: 600, tCold: 300 } as const;

/** Work given up because the total entropy grew: T_c·ΔS_total, J. */
export function lostWork(tCold: number, dsTotal: number): number {
  if (tCold <= 0) throw new RangeError("temperature must be positive (kelvin)");
  return tCold * dsTotal;
}

/** An engine that reaches `share` (0 to 1) of the Carnot limit; 0 is plain conduction. */
export function engineAtShare(heat: number, tHot: number, tCold: number, share: number): EngineLedger & { lost: number } {
  const limit = 1 - tCold / tHot;
  const ledger = engineLedger(heat, tHot, tCold, limit * share);
  return { ...ledger, lost: lostWork(tCold, ledger.dsTotal) };
}

// ── Free expansion against a slow one at the same temperature ───────────────

export const TWO_PATHS = {
  n: 1,
  T: 300,
  /** Volume at the start, L. */
  V1: 10,
  open: 0.8,
  /** When the freely expanding gas counts as settled, s. */
  settled: 6.2,
  /** When the slow piston stops, s. */
  slow: 7.2,
  duration: 8,
} as const;

export interface TwoPathsLedger {
  gas: number;
  /** Change of the surroundings for the slow path; for the free one it is zero. */
  surroundingsSlow: number;
  totalFree: number;
  totalSlow: number;
  /** Heat taken in and work done on the slow path, J. */
  work: number;
}

export function twoPathsLedger(ratio: number, n: number = TWO_PATHS.n, T: number = TWO_PATHS.T): TwoPathsLedger {
  const gas = ratio === 1 ? 0 : freeExpansionDs(n, 1, ratio);
  const slow = dsIsothermal(n, 1, ratio);
  return { gas, surroundingsSlow: -slow, totalFree: gas, totalSlow: 0, work: T * slow };
}

/** Volume ratio reached by the slow piston at time t. */
export function slowRatio(ratio: number, t: number): number {
  const { open, slow } = TWO_PATHS;
  const f = Math.min(1, Math.max(0, (t - open) / (slow - open)));
  return 1 + (ratio - 1) * f;
}

// ── Particles that cross a box without meeting one another ──────────────────

/** Where a point moving at constant speed is, bouncing between lo and hi. */
export function bounce(x0: number, v: number, t: number, lo: number, hi: number): { x: number; v: number } {
  const span = hi - lo;
  const raw = (x0 - lo + v * t) / span;
  const phase = ((raw % 2) + 2) % 2;
  return phase <= 1 ? { x: lo + phase * span, v } : { x: lo + (2 - phase) * span, v: -v };
}

/** The same, but shut in between lo and hi until `open`, and free between wideLo and wideHi after it. */
export function released(
  x0: number, v: number, t: number, open: number,
  lo: number, hi: number, wideLo: number, wideHi: number,
): number {
  if (t <= open) return bounce(x0, v, t, lo, hi).x;
  const at = bounce(x0, v, open, lo, hi);
  return bounce(at.x, at.v, t - open, wideLo, wideHi).x;
}

export interface Drifter {
  /** Start, as a fraction of the region it is shut in, and of the height. */
  x: number;
  y: number;
  /** Speeds in box widths and heights per second. */
  vx: number;
  vy: number;
}

export function makeDrifters(count: number, seed: number): Drifter[] {
  const rng = createRng(seed);
  return Array.from({ length: count }, () => {
    const angle = uniform(rng, 0, 2 * Math.PI);
    const speed = uniform(rng, 0.06, 0.22);
    return { x: rng(), y: rng(), vx: speed * Math.cos(angle), vy: speed * Math.sin(angle) };
  });
}

// ── Mixing ──────────────────────────────────────────────────────────────────

export const MIXING = { moles: 2, particles: 240, open: 1.5, duration: 18 } as const;

/**
 * Entropy one gas has gained when a share `f` of it is in the part of the box
 * where all of it began. That part is the fraction `x` of the volume. Per part
 * the gas is taken as spread evenly:
 *
 *   ΔS/nR = −f ln(f/x) − (1 − f) ln((1 − f)/(1 − x)) − ln x.
 *
 * For x = 1/2 this is the binary entropy −f ln f − (1 − f) ln(1 − f).
 * Zero at f = 1, and largest, −ln x, at f = x.
 */
export function spreadingEntropy(n: number, f: number, x: number): number {
  if (!(x > 0 && x < 1)) throw new RangeError("x must lie between 0 and 1");
  if (f < 0 || f > 1) throw new RangeError("f must lie between 0 and 1");
  const term = (p: number, q: number) => (p === 0 ? 0 : -p * Math.log(p / q));
  return n * R_GAS * (term(f, x) + term(1 - f, 1 - x) - Math.log(x));
}

export interface MixingState {
  /** Share of each gas that is in the part where gas A began. */
  aFirst: number;
  bFirst: number;
  /** Entropy gained so far by both gases, J/K. */
  ds: number;
}

/** Positions of both gases at time t, in fractions of the box. `x` is the share of gas A. */
export function mixingPositions(a: readonly Drifter[], b: readonly Drifter[], x: number, t: number) {
  const place = (p: Drifter, lo: number, hi: number) => ({
    x: released(lo + p.x * (hi - lo), p.vx, t, MIXING.open, lo, hi, 0, 1),
    y: bounce(p.y, p.vy, t, 0, 1).x,
  });
  return { a: a.map((p) => place(p, 0, x)), b: b.map((p) => place(p, x, 1)) };
}

export function mixingState(a: readonly Drifter[], b: readonly Drifter[], x: number, t: number, different: boolean): MixingState {
  const at = mixingPositions(a, b, x, t);
  const share = (ps: { x: number }[]) => ps.filter((p) => p.x <= x).length / ps.length;
  // Before the partition goes, rounding must not put a molecule on the far side.
  const aFirst = t <= MIXING.open ? 1 : share(at.a);
  const bFirst = t <= MIXING.open ? 0 : share(at.b);
  const nA = MIXING.moles * x;
  const ds = different
    ? spreadingEntropy(nA, aFirst, x) + spreadingEntropy(MIXING.moles - nA, 1 - bFirst, 1 - x)
    : 0;
  return { aFirst, bFirst, ds };
}

// ── Cycles in the temperature–entropy plane ─────────────────────────────────

export type TsCycleKind = "carnot" | "otto" | "diesel";
export interface TsPoint {
  /** Entropy above its lowest value in the cycle, J/K. */
  s: number;
  t: number;
}

/** 0.3 mol of a two-atom gas such as air: C_V = 5R/2, C_P = 7R/2. */
export const TS_GAS = { n: 0.3, cv: 2.5 * R_GAS, cp: 3.5 * R_GAS } as const;

export interface TsCycle {
  /** Corners in the order the gas meets them, from the coldest one. */
  corners: [TsPoint, TsPoint, TsPoint, TsPoint];
  /** The upper leg, on which heat comes in, and the lower one, on which it leaves. */
  heating: TsPoint[];
  cooling: TsPoint[];
  heatIn: number;
  heatOut: number;
  work: number;
  efficiency: number;
}

/** A leg of constant heat capacity: T = T₁·exp((S − S₁)/C). */
export function constantCapacityLeg(from: TsPoint, sEnd: number, capacity: number, steps = 40): TsPoint[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const s = from.s + ((sEnd - from.s) * i) / steps;
    return { s, t: from.t * Math.exp((s - from.s) / capacity) };
  });
}

/**
 * Three ideal cycles with one hottest temperature, one coldest temperature and
 * one span of entropy. Carnot takes in and gives off heat at constant
 * temperature; Otto does both at constant volume; Diesel takes it in at
 * constant pressure and gives it off at constant volume.
 */
export function tsCycle(kind: TsCycleKind, tHot: number, tCold: number, ds: number): TsCycle {
  if (!(tCold > 0 && tHot > tCold)) throw new RangeError("require 0 < tCold < tHot");
  if (ds <= 0) throw new RangeError("the span of entropy must be positive");
  const { n, cv, cp } = TS_GAS;
  if (kind === "carnot") {
    const heating = [{ s: 0, t: tHot }, { s: ds, t: tHot }];
    const cooling = [{ s: ds, t: tCold }, { s: 0, t: tCold }];
    return finish(heating, cooling, tHot * ds, tCold * ds);
  }
  const top = n * (kind === "otto" ? cv : cp);
  const t2 = tHot * Math.exp(-ds / top);
  const t4 = tCold * Math.exp(ds / (n * cv));
  if (t2 < tCold) throw new RangeError("the span of entropy is too large for these temperatures");
  const heating = constantCapacityLeg({ s: 0, t: t2 }, ds, top);
  const cooling = constantCapacityLeg({ s: ds, t: t4 }, 0, n * cv);
  return finish(heating, cooling, top * (tHot - t2), n * cv * (t4 - tCold));
}

function finish(heating: TsPoint[], cooling: TsPoint[], heatIn: number, heatOut: number): TsCycle {
  const work = heatIn - heatOut;
  return {
    corners: [cooling[cooling.length - 1], heating[0], heating[heating.length - 1], cooling[0]],
    heating, cooling, heatIn, heatOut, work, efficiency: work / heatIn,
  };
}

/** Area under a leg down to 0 K, J: the heat on it (positive to higher entropy). */
export function areaUnder(leg: readonly TsPoint[]): number {
  let sum = 0;
  for (let i = 1; i < leg.length; i++) sum += ((leg[i].t + leg[i - 1].t) / 2) * (leg[i].s - leg[i - 1].s);
  return sum;
}
