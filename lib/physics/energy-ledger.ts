import { g_SI } from "./constants";
import { gravitationalPE, kineticEnergy } from "./energy";

/**
 * The energy ledger of a ball that is dropped and bounces: potential, kinetic,
 * and the heat each bounce makes. Air drag is left out, so energy leaves the
 * motion only at the floor. Each impact is instantaneous and returns the
 * fraction `restitution` of the speed, hence `restitution²` of the energy.
 */
export interface BounceSetup {
  /** Drop height of the ball's lowest point above the floor, m. */
  dropHeight: number;
  /** Coefficient of restitution, 0 (no bounce) to 1 (perfect bounce). */
  restitution: number;
  /** kg */
  mass: number;
  /** m/s² */
  g?: number;
}

export interface LedgerState {
  /** m above the floor */
  height: number;
  /** m/s, positive upwards */
  velocity: number;
  /** Bounces so far; Infinity once the ball has come to rest. */
  bounces: number;
  /** J, each worked out from its own formula */
  potential: number;
  kinetic: number;
  heat: number;
}

/** An arc shorter than this (s) is taken as rest: far below one frame. */
const MIN_ARC = 1e-6;

/** Time of the first impact, s. */
export function firstImpactTime({ dropHeight, g = g_SI }: BounceSetup): number {
  return Math.sqrt((2 * dropHeight) / g);
}

/** Energy at release, J: all of it potential. */
export function releaseEnergy({ dropHeight, mass, g = g_SI }: BounceSetup): number {
  return gravitationalPE(mass, dropHeight, g);
}

/**
 * When the ball comes to rest, s. Infinitely many bounces fit into a finite
 * time, t₀(1 + e)/(1 − e). A perfect bouncer never rests.
 */
export function restTime(setup: BounceSetup): number {
  const e = setup.restitution;
  return e >= 1 ? Infinity : (firstImpactTime(setup) * (1 + e)) / (1 - e);
}

/** Times of the impacts up to `until`, s. Arcs too short to see are left out. */
export function impactTimes(setup: BounceSetup, until: number): number[] {
  const t0 = firstImpactTime(setup);
  const times: number[] = [];
  let arc = 2 * t0;
  for (let t = t0; t <= until; t += arc) {
    times.push(t);
    arc *= setup.restitution;
    if (arc < MIN_ARC) break;
  }
  return times;
}

/** The ledger at time `t` after release. At an impact it gives the state just after. */
export function ledgerAt(t: number, setup: BounceSetup): LedgerState {
  const { dropHeight, restitution: e, mass, g = g_SI } = setup;
  const t0 = firstImpactTime(setup);
  const split = (height: number, velocity: number, bounces: number): LedgerState => ({
    height,
    velocity,
    bounces,
    potential: gravitationalPE(mass, height, g),
    kinetic: kineticEnergy(mass, velocity),
    heat: releaseEnergy(setup) * (1 - Math.pow(e, 2 * bounces)),
  });

  if (t < t0) return split(dropHeight - 0.5 * g * t * t, -g * t, 0);

  const atRest: LedgerState = {
    height: 0,
    velocity: 0,
    bounces: Infinity,
    potential: 0,
    kinetic: 0,
    heat: releaseEnergy(setup),
  };
  if (t >= restTime(setup)) return atRest;

  const impacts = impactTimes(setup, t);
  const bounces = impacts.length;
  const start = impacts[bounces - 1]!;
  const up = g * t0 * Math.pow(e, bounces);
  const since = t - start;
  // Past the last arc worth following: what little is left counts as rest.
  if (since > (2 * up) / g + MIN_ARC) return atRest;
  const s = Math.min(since, (2 * up) / g);
  return split(Math.max(0, up * s - 0.5 * g * s * s), up - g * s, bounces);
}
