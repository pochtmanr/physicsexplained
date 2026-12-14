import { lnBinomial } from "./thermodynamics/multiplicity";
import { createRng, gaussian } from "./thermodynamics/random";

/**
 * A thin gas let out of the left half of a box.
 *
 * The particles do not meet each other; each flies straight and bounces off
 * the walls, so its place is an exact function of time (a triangle wave). Box
 * coordinates run from 0 to 1 both ways, and the middle is at x = 0.5.
 *
 * "Arrangements" counts which particle is in which half: with k of N on the
 * left there are W = N!/(k!(N − k)!), and the entropy is S = k_B ln W.
 */
export interface GasParticle {
  /** Place at t = 0. */
  x: number;
  y: number;
  /** Box widths, and box heights, per second. */
  vx: number;
  vy: number;
}

/** Largest number of particles the figure can show. */
export const GAS_MAX = 100;
/** Spread of the sideways velocity, box widths per second. */
const SIGMA = 0.3;
/** Picked so that 4 particles gather again about as often as chance says. */
const SEED = 997;

/**
 * Particles that start at random places in the left half, with the bell-curve
 * velocities of a gas. A smaller gas is the start of the same list, so adding
 * particles leaves the others alone.
 */
export function gasInLeftHalf(count: number, seed = SEED): GasParticle[] {
  const rng = createRng(seed);
  return Array.from({ length: count }, () => ({
    x: 0.5 * rng(),
    y: rng(),
    vx: gaussian(rng) * SIGMA,
    vy: gaussian(rng) * SIGMA,
  }));
}

/** Place between walls at 0 and 1 after moving freely with elastic bounces. */
export function bounced(start: number, velocity: number, t: number): number {
  const s = (((start + velocity * t) % 2) + 2) % 2;
  return s <= 1 ? s : 2 - s;
}

/** How many particles are in the left half at time t. */
export function countLeft(gas: readonly GasParticle[], t: number): number {
  let left = 0;
  for (const p of gas) if (bounced(p.x, p.vx, t) < 0.5) left++;
  return left;
}

/** ln W for k of n particles on the left: the entropy in units of k_B. */
export function lnArrangements(n: number, k: number): number {
  return k === 0 || k === n ? 0 : lnBinomial(n, k);
}

export interface GasRun {
  /** Number on the left at each of `steps + 1` even times. */
  left: number[];
  /** Spells with everyone back on the left, after the first time one left. */
  returns: { from: number; to: number }[];
}

export function gasRun(gas: readonly GasParticle[], tMax: number, steps: number): GasRun {
  const left = Array.from({ length: steps + 1 }, (_, i) => countLeft(gas, (i / steps) * tMax));
  const returns: GasRun["returns"] = [];
  let spread = false;
  let open = false;
  left.forEach((k, i) => {
    const t = (i / steps) * tMax;
    if (k < gas.length) {
      spread = true;
      open = false;
    } else if (spread && open) {
      returns[returns.length - 1]!.to = t;
    } else if (spread) {
      returns.push({ from: t, to: t });
      open = true;
    }
  });
  return { left, returns };
}
