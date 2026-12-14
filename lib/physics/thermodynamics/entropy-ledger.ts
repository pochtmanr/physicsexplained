/**
 * Entropy ledgers for the dictionary article on the second law: two blocks in
 * contact, and an engine asked for a given share of work.
 *
 * Temperatures are absolute (kelvin), heats in joules, entropies in J/K.
 */

import { carnotEfficiency } from "./carnot";

/** 0 °C in kelvin. */
export const ZERO_CELSIUS = 273.15;

/** Two equal copper blocks of 1 kg that touch and are sealed off from the rest. */
export const BLOCKS = {
  /** Heat capacity of each, J/K: 1 kg × 385 J/(kg·K). */
  capacity: 385,
  /** Time in which their temperature difference falls by a factor e, s. */
  tau: 60,
} as const;

export interface BlocksState {
  left: number;
  right: number;
  /** Heat that has passed from left to right since contact, J (signed). */
  heat: number;
  /** Heat per second passing from left to right, W (signed). */
  flow: number;
  /** Entropy changes since contact, J/K. */
  dsLeft: number;
  dsRight: number;
  dsTotal: number;
}

/**
 * The blocks `t` seconds after contact. Heat flows in proportion to the
 * temperature difference, so the difference decays exponentially about the
 * mean. Each block keeps an even temperature, so dS = C dT / T integrates to
 * C ln(T / T₀).
 */
export function blocksInContact(left0: number, right0: number, t: number): BlocksState {
  if (left0 <= 0 || right0 <= 0) throw new RangeError("temperatures must be positive (kelvin)");
  const { capacity, tau } = BLOCKS;
  const mean = (left0 + right0) / 2;
  const half = ((left0 - right0) / 2) * Math.exp(-t / tau);
  const left = mean + half;
  const right = mean - half;
  const dsLeft = capacity * Math.log(left / left0);
  const dsRight = capacity * Math.log(right / right0);
  return {
    left,
    right,
    heat: capacity * (left0 - left),
    flow: (capacity * half) / tau,
    dsLeft,
    dsRight,
    dsTotal: dsLeft + dsRight,
  };
}

/**
 * The same film run backwards, `t` seconds after its start: the blocks begin
 * almost equal and drift apart. Entropy and heat count from the start of the
 * backward film.
 */
export function blocksBackwards(
  left0: number,
  right0: number,
  t: number,
  length: number,
): BlocksState {
  const end = blocksInContact(left0, right0, length);
  const now = blocksInContact(left0, right0, length - t);
  return {
    left: now.left,
    right: now.right,
    heat: now.heat - end.heat,
    flow: -now.flow,
    dsLeft: now.dsLeft - end.dsLeft,
    dsRight: now.dsRight - end.dsRight,
    dsTotal: now.dsTotal - end.dsTotal,
  };
}

export interface EngineLedger {
  work: number;
  rejected: number;
  /** Entropy change of the hot side, J/K (negative). */
  dsHot: number;
  dsCold: number;
  dsTotal: number;
  /** Largest share of the heat that can become work. */
  limit: number;
  /** False when the total entropy would fall. */
  allowed: boolean;
}

/**
 * Ledger for an engine that takes `heat` from a source at `tHot`, turns the
 * share `efficiency` into work and gives the rest to a sink at `tCold`. The
 * engine runs in a cycle, so its own entropy does not change.
 */
export function engineLedger(
  heat: number,
  tHot: number,
  tCold: number,
  efficiency: number,
): EngineLedger {
  const limit = carnotEfficiency(tHot, tCold);
  const work = heat * efficiency;
  const rejected = heat - work;
  const dsHot = -heat / tHot;
  const dsCold = rejected / tCold;
  return {
    work,
    rejected,
    dsHot,
    dsCold,
    dsTotal: dsHot + dsCold,
    limit,
    allowed: efficiency <= limit + 1e-12,
  };
}
