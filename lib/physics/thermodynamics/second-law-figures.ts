/**
 * Numbers for the figures on the second-law page: the two accounts of a film of
 * two blocks, and an engine that runs on sea water.
 *
 * Temperatures are absolute (kelvin), heats in joules, entropies in J/K.
 */

import { BLOCKS, blocksBackwards, blocksInContact } from "./entropy-ledger";
import { oceanEngine } from "./second-law";

/** Length of the film of the two blocks, s. */
export const FILM_LENGTH = 300;

export interface FilmTallies {
  /** Temperatures at the moment shown, K. */
  a: number;
  b: number;
  /** Heat per second from A to B, W (signed). */
  flow: number;
  /** Energy gained since the film began, J. */
  energyA: number;
  energyB: number;
  energyTotal: number;
  /** Entropy gained since the film began, J/K. */
  entropyA: number;
  entropyB: number;
  entropyTotal: number;
  /** Whether each law would let the film be real. */
  firstLaw: boolean;
  secondLaw: boolean;
}

/**
 * Energy and entropy accounts `t` seconds into the film of two blocks in
 * contact, starting at `a0` and `b0` when it runs forwards. Backwards, the same
 * film starts where the forward one ends.
 */
export function filmTallies(a0: number, b0: number, t: number, backwards: boolean): FilmTallies {
  const film = (time: number) =>
    backwards ? blocksBackwards(a0, b0, time, FILM_LENGTH) : blocksInContact(a0, b0, time);
  const s = film(t);
  const start = film(0);
  const energyA = BLOCKS.capacity * (s.left - start.left);
  const energyB = BLOCKS.capacity * (s.right - start.right);
  return {
    a: s.left,
    b: s.right,
    flow: s.flow,
    energyA,
    energyB,
    energyTotal: energyA + energyB,
    entropyA: s.dsLeft,
    entropyB: s.dsRight,
    entropyTotal: s.dsTotal,
    firstLaw: Math.abs(energyA + energyB) < 1e-6,
    secondLaw: s.dsTotal > -1e-9,
  };
}

export interface OceanLedger {
  runs: boolean;
  /** Largest share of the heat that can become work. */
  limit: number;
  /** Heat from the surface water, the most work and the least heat rejected, J. */
  heat: number;
  work: number;
  rejected: number;
}

/**
 * Best case for an engine that takes `heat` from the surface water. Without
 * colder water it takes nothing in and gives nothing out.
 */
export function oceanLedger(heat: number, tSurface: number, tDeep: number | null): OceanLedger {
  const { efficiencyBound: limit, works: runs } = oceanEngine(tSurface, tDeep ?? tSurface);
  if (!runs) return { runs, limit: 0, heat: 0, work: 0, rejected: 0 };
  return { runs, limit, heat, work: heat * limit, rejected: heat * (1 - limit) };
}

/**
 * What a real plant would convert between 26 °C and 4 °C, as a share of the heat:
 * 3 to 4 per cent (L. A. Vega, Marine Technology Society Journal 36(4), 2002).
 */
export const REAL_OCEAN_PLANT = { low: 0.03, high: 0.04 } as const;
