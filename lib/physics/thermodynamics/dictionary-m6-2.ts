/**
 * Figures of the dictionary terms helmholtz-free-energy, gibbs-free-energy,
 * legendre-transform, landauer-principle and szilard-engine.
 * Pure TS, SI units unless a name says otherwise, no React.
 */
import { BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { R_GAS } from "./entropy";
import { landauerLimit } from "./free-energy";
import { szilardWorkWithError } from "./szilard-cycle";

// ── Helmholtz: work from a bath ────────────────────────────────────────────

/** One mole of an ideal gas in a bath at 300 K, let out from 10 litres. */
export const BATH = { T: 300, start: 10, max: 40 } as const;

export interface BathWork {
  /** Fall of the free energy, the most work this change can give, J. */
  limit: number;
  /** Work done when the outside pushes back with `resistance` times the pressure of the gas, J. The bath gives the same amount of heat, since U stays. */
  work: number;
  /** T times the entropy made on the way, J. */
  wasted: number;
}

export function bathWork(litres: number, resistance: number): BathWork {
  const limit = R_GAS * BATH.T * Math.log(litres / BATH.start);
  return { limit, work: resistance * limit, wasted: (1 - resistance) * limit };
}

// ── Helmholtz: a wall between two gases ────────────────────────────────────

/** A closed vessel at 300 K with a wall that can slide; 1 mol on side A. */
export const WALL = { T: 300, litres: 50, molesA: 1 } as const;

/** Share of the vessel on side A when the wall is at rest: equal pressures. */
export const wallRest = (molesB: number) => WALL.molesA / (WALL.molesA + molesB);

/** F of both gases with side A holding the share x, above the lowest F, J. */
export function wallFreeEnergy(x: number, molesB: number): number {
  const rest = wallRest(molesB);
  const nA = WALL.molesA;
  return -R_GAS * WALL.T * (nA * Math.log(x / rest) + molesB * Math.log((1 - x) / (1 - rest)));
}

/** Pressures on the two sides, bar. */
export function wallPressures(x: number, molesB: number): { a: number; b: number } {
  const p = (n: number, share: number) => (n * R_GAS * WALL.T) / (share * WALL.litres * 1e-3) / 1e5;
  return { a: p(WALL.molesA, x), b: p(molesB, 1 - x) };
}

// ── Gibbs: a reaction that stops part of the way ───────────────────────────

/** N₂O₄ → 2 NO₂ at 1 bar, both as ideal gases. Heats of formation (kJ/mol) and entropies (J/(mol K)) at 298.15 K, NIST WebBook (Chase 1998). */
const N2O4 = { h: 9.08, s: 304.38 };
const NO2 = { h: 33.1, s: 240.04 };
export const DIMER = { dH: (2 * NO2.h - N2O4.h) * 1000, dS: 2 * NO2.s - N2O4.s } as const;

/** ΔG° of splitting, with ΔH and ΔS taken as constant, J/mol. */
export const dimerGibbs = (T: number) => DIMER.dH - T * DIMER.dS;
export const dimerConstant = (T: number) => Math.exp(-dimerGibbs(T) / (R_GAS * T));
/** Share of the N₂O₄ that is split when G is lowest, at 1 bar. */
export function dimerEquilibrium(T: number): number {
  const K = dimerConstant(T);
  return Math.sqrt(K / (K + 4));
}

const xlnx = (x: number) => (x > 0 ? x * Math.log(x) : 0);

/** G when the share ξ of one mole of N₂O₄ is split, against unsplit gas, J. `mixed` false leaves the two gases apart. */
export function dimerMixtureGibbs(xi: number, T: number, mixed = true): number {
  const straight = xi * dimerGibbs(T);
  if (!mixed) return straight;
  const total = 1 + xi;
  return straight + R_GAS * T * total * (xlnx((1 - xi) / total) + xlnx((2 * xi) / total));
}

// ── Legendre: one oscillator, its energy as a function of entropy ──────────

/** Energy in quanta, entropy in k_B, t = k_BT over one quantum. The zero-point energy is left out. */
export interface OscillatorState {
  /** Mean energy, entropy and free energy U − TS. */
  u: number;
  s: number;
  f: number;
}
export function oscillatorAt(t: number): OscillatorState {
  const u = 1 / Math.expm1(1 / t);
  const f = t * Math.log(-Math.expm1(-1 / t));
  return { u, f, s: (u - f) / t };
}

// ── Legendre: momentum and velocity ────────────────────────────────────────

export type MotionLaw = "newton" | "einstein";
/** Momentum over mc at velocity b = v/c. */
export const momentumOf = (b: number, law: MotionLaw) => (law === "newton" ? b : b / Math.sqrt(1 - b * b));

/** The rectangle p·v and its two parts, in units of mc²: L is the area under p(v), H the area beside it. */
export function splitRectangle(b: number, law: MotionLaw): { pv: number; L: number; H: number } {
  const pv = b * momentumOf(b, law);
  const L = law === "newton" ? (b * b) / 2 : 1 - Math.sqrt(1 - b * b);
  return { pv, L, H: pv - L };
}

// ── Landauer: eight one-molecule cells ─────────────────────────────────────

export const CELLS = 8;
/** Seconds of one run: the wall is lifted, the pistons press, the wall is back, end. For a flip the boxes turn from `open` to `pressed`. */
export const RESET = { open: 1.2, free: 1.8, press: 2.2, pressed: 5.2, end: 6.2 } as const;
export type CellAction = "reset" | "flip";

/** The bits of a number from 0 to 255, first cell first. */
export const bitsOf = (n: number): number[] => Array.from({ length: CELLS }, (_, i) => (n >> (CELLS - 1 - i)) & 1);
export const cellsAfter = (n: number, action: CellAction) => (action === "reset" ? 0 : 255 - n);

const ramp = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

export interface CellFrame {
  /** Room of the molecule along its box, 0 to 1; half 0 is the first half. */
  from: number;
  to: number;
  molecule: number;
  /** Place of the piston (1 = at the far end), and whether the middle wall stands. */
  piston: number;
  wall: boolean;
  /** Turn of the box, in half turns. */
  turn: number;
}

export function cellFrame(cell: number, bit: number, action: CellAction, t: number): CellFrame {
  const opened = action === "reset" ? ramp(t, RESET.open, RESET.free) : 0;
  const piston = action === "reset" ? 1 - 0.5 * ramp(t, RESET.press, RESET.pressed) : 1;
  const from = bit === 1 ? 0.5 * (1 - opened) : 0;
  const to = Math.min(piston, bit === 1 ? 1 : 0.5 + 0.5 * opened);
  // Schematic flight: to and fro at a steady pace, each cell with its own.
  const phase = (0.37 * cell + (0.5 + 0.045 * cell) * t) % 1;
  const swing = phase < 0.5 ? 2 * phase : 2 - 2 * phase;
  const margin = 0.07;
  return {
    from, to, piston,
    molecule: from + margin + (to - from - 2 * margin) * swing,
    wall: action === "flip" || t < RESET.open || t >= RESET.pressed,
    turn: action === "flip" ? ramp(t, RESET.open, RESET.pressed) : 0,
  };
}

/** Heat given off by all cells up to time t in the slow limit, J: none for a flip. */
export function resetHeat(t: number, T: number, action: CellAction): number {
  if (action === "flip") return 0;
  return -CELLS * BOLTZMANN_CONSTANT * T * Math.log(1 - 0.5 * ramp(t, RESET.press, RESET.pressed));
}

// ── Landauer: the measured cost of haste ───────────────────────────────────

/** Bérut, Petrosyan and Ciliberto 2015: ⟨Q⟩ = k_BT (ln 2 + B/τ), B in seconds, error bars in k_BT. */
export const LYON = { B: 8.15, error: 0.15, longest: 40 } as const;
/** Mean heat of one erasure that lasts τ seconds, in k_BT; `drag` scales the friction on the bead. */
export const erasureHeat = (tau: number, drag = 1) => Math.LN2 + (drag * LYON.B) / tau;

// ── Szilárd: a look that can be wrong ──────────────────────────────────────

/** Work over k_BT when the molecule's half grows to the share v of the box, for a right and a wrong note, and the mean if a share e of the notes is wrong. */
export function noisyWork(v: number, e: number): { right: number; wrong: number; mean: number } {
  const right = Math.log(2 * v);
  const wrong = Math.log(2 * (1 - v));
  return { right, wrong, mean: (1 - e) * right + (e > 0 ? e * wrong : 0) };
}
/** Bits learnt from one look: 1 − H(e). */
export const bitsLearnt = (e: number) => szilardWorkWithError(300, e) / landauerLimit(300);
