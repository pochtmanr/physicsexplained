/**
 * Models behind the figures of FIG.14 (Boltzmann's entropy formula).
 * Entropies in J/K, amounts in moles.
 */
import { BOLTZMANN_K } from "./boltzmann-entropy";
import { bounce, makeDrifters, spreadingEntropy } from "./entropy-figures";
import { lnBinomial } from "./multiplicity";

// ── Two independent sets of coins: counts multiply, logarithms add ──────────

export const COINS = { min: 1, max: 5 } as const;

/** Arrangements of n coins that each show one of two faces: 2ⁿ. */
export function coinArrangements(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new RangeError("n must be a whole number, zero or more");
  return 2 ** n;
}

export interface PairLedger {
  omegaA: number;
  omegaB: number;
  /** Arrangements of both together, Ω_A·Ω_B. */
  omega: number;
  lnA: number;
  lnB: number;
  ln: number;
  /** k_B·ln Ω of both together, J/K. */
  entropy: number;
}

export function pairLedger(coinsA: number, coinsB: number): PairLedger {
  const omegaA = coinArrangements(coinsA);
  const omegaB = coinArrangements(coinsB);
  const omega = omegaA * omegaB;
  const ln = Math.log(omega);
  return { omegaA, omegaB, omega, lnA: Math.log(omegaA), lnB: Math.log(omegaB), ln, entropy: BOLTZMANN_K * ln };
}

/** Which arrangement of A (column) and of B (row) the joint arrangement `index` is; both from 0. */
export function pairAt(index: number, omegaA: number): { column: number; row: number } {
  return { column: index % omegaA, row: Math.floor(index / omegaA) };
}

/** The faces of n coins in arrangement `index`: true is heads. The first coin changes slowest. */
export function coinFaces(index: number, n: number): boolean[] {
  return Array.from({ length: n }, (_, i) => Math.floor(index / 2 ** (n - 1 - i)) % 2 === 0);
}

// ── Two gases and a wall that can be taken away and put back ────────────────

/** Discs drawn for each gas. */
export const DISCS_PER_GAS = 80;
/** Speeds against those of FIG.12c, so that the gases are mixed after some ten seconds. */
const PACE = 1.7;

export interface GasDisc {
  /** Place as a fraction of the box; the wall is at x = 1/2. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  gas: "a" | "b";
}

/** Gas A in the first half, gas B in the second. The same every time. */
export function startDiscs(): GasDisc[] {
  const place = (gas: "a" | "b", seed: number) =>
    makeDrifters(DISCS_PER_GAS, seed).map((d) => ({ ...d, vx: PACE * d.vx, vy: PACE * d.vy, x: (gas === "a" ? 0 : 0.5) + d.x / 2, gas }));
  return [...place("a", 11), ...place("b", 29)];
}

/** Moves every disc by dt seconds. With the wall in place a disc stays in the half it is in. */
export function stepDiscs(discs: readonly GasDisc[], dt: number, open: boolean): GasDisc[] {
  return discs.map((d) => {
    const [lo, hi] = open ? [0, 1] : d.x < 0.5 ? [0, 0.5] : [0.5, 1];
    const across = bounce(d.x, d.vx, dt, lo, hi);
    const up = bounce(d.y, d.vy, dt, 0, 1);
    return { ...d, x: across.x, vx: across.v, y: up.x, vy: up.v };
  });
}

/** Share of a gas that is in the half where all of it began. */
export function homeShare(discs: readonly GasDisc[], gas: "a" | "b"): number {
  const own = discs.filter((d) => d.gas === gas);
  return own.filter((d) => d.x < 0.5 === (gas === "a")).length / own.length;
}

export interface MixingCount {
  /** From the room each molecule has gained, as if every molecule carried a label, J/K. */
  room: number;
  /** From not counting swaps of identical molecules between the halves, J/K; zero for two gases. */
  swaps: number;
  /** The change of entropy, J/K. */
  change: number;
}

/**
 * Entropy gained from the start by `moles` of each gas, when the shares
 * `shareA` and `shareB` of them are in their first halves. For molecules
 * without labels, sending as many across as come back is no change at all: the
 * factor gained from the room is divided out again.
 */
export function mixingCount(moles: number, shareA: number, shareB: number, sameGas: boolean): MixingCount {
  const room = spreadingEntropy(moles, shareA, 0.5) + spreadingEntropy(moles, shareB, 0.5);
  const swaps = sameGas ? -room : 0;
  return { room, swaps, change: room + swaps };
}

/** Exponent x of the factor 10^x by which Ω grows when the entropy grows by dS. */
export function growthExponent(dS: number): number {
  return dS / (BOLTZMANN_K * Math.LN10);
}

/**
 * Exactly, for N molecules of one gas on each side: ln of the factor by which
 * Ω = Mᴺ/N! per side grows when the wall goes, 2N ln 2 − ln C(2N, N). It is
 * about ½ ln(πN), which no measurement could find.
 */
export function sameGasRemainder(perSide: number): number {
  if (perSide <= 0) throw new RangeError("the number of molecules must be positive");
  return perSide < 1e4 ? 2 * perSide * Math.LN2 - lnBinomial(2 * perSide, perSide) : 0.5 * Math.log(Math.PI * perSide);
}

const RAISED: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

/** "3.6 × 10²³", for readouts. */
export function powerOfTen(value: number, digits = 1): string {
  const [mantissa, exponent] = value.toExponential(digits).split("e");
  const raised = String(Number(exponent)).replace(/./g, (c) => RAISED[c]);
  return `${mantissa} × 10${raised}`;
}
