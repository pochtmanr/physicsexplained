/**
 * FIG.09 HEAT ENGINES AND SADI CARNOT — the cycle leg by leg, and the pair of
 * engines used in the proof of Carnot's theorem.
 *
 * Signs on a leg: Q is heat INTO the gas, W is work done BY the gas, ΔU = Q − W.
 * Heats and work of a whole engine are positive amounts. SI units. React-free.
 */
import {
  R_GAS,
  carnotCycleStates,
  carnotEfficiency,
  type CarnotParams,
  type CarnotState,
} from "./carnot";

/** Amount of gas (mol) that takes in `heat` joules on an isotherm at T while its volume grows by `ratio`. */
export function amountForHeat(heat: number, T: number, ratio: number): number {
  return heat / (R_GAS * T * Math.log(ratio));
}

export interface CarnotLeg {
  /** Heat into the gas, J. */
  Q: number;
  /** Work done by the gas, J. */
  W: number;
}

/** Heat and work on the four legs 1→2, 2→3, 3→4, 4→1. */
export function carnotLegs(params: CarnotParams): [CarnotLeg, CarnotLeg, CarnotLeg, CarnotLeg] {
  carnotCycleStates(params); // validates
  const { nMoles: n, gamma, tHot, tCold, expansionRatio } = params;
  const hot = n * R_GAS * tHot * Math.log(expansionRatio);
  const cold = n * R_GAS * tCold * Math.log(expansionRatio);
  const adiabatic = (n * R_GAS * (tHot - tCold)) / (gamma - 1);
  return [
    { Q: hot, W: hot },
    { Q: 0, W: adiabatic },
    { Q: -cold, W: -cold },
    { Q: 0, W: -adiabatic },
  ];
}

/** State of the gas a fraction f (0 to 1, by volume) along leg 0 to 3. */
export function carnotStateAt(params: CarnotParams, leg: number, f: number): CarnotState {
  const states = carnotCycleStates(params);
  const a = states[leg];
  const b = states[(leg + 1) % 4];
  const v = a.v + (b.v - a.v) * f;
  const t = leg % 2 === 0 ? a.t : a.t * Math.pow(a.v / v, params.gamma - 1);
  return { v, t, p: (params.nMoles * R_GAS * t) / v };
}

export interface CoupledEngines {
  /** Work the claimed engine delivers, all of it spent on the reversed Carnot engine, J. */
  work: number;
  /** Heat the claimed engine gives to the cold reservoir, J. */
  claimedCold: number;
  /** Heat the reversed Carnot engine gives to the hot reservoir, J. */
  reversedHot: number;
  /** Heat the reversed Carnot engine takes from the cold reservoir, J. */
  reversedCold: number;
  /** Net heat carried from the cold to the hot reservoir, with no net work, J. Negative: heat runs down. */
  uphill: number;
}

/**
 * An engine of efficiency `claimed` takes `heat` from the reservoir at tHot
 * and drives a Carnot engine backwards between the same reservoirs.
 * uphill = heat · (claimed/η_C − 1): positive exactly when claimed > η_C.
 */
export function coupledEngines(claimed: number, heat: number, tHot: number, tCold: number): CoupledEngines {
  if (!(claimed > 0 && claimed <= 1)) throw new RangeError("claimed efficiency must be in (0, 1]");
  if (!(heat > 0)) throw new RangeError("heat must be positive");
  const work = claimed * heat;
  const reversedHot = work / carnotEfficiency(tHot, tCold);
  return {
    work,
    claimedCold: heat - work,
    reversedHot,
    reversedCold: reversedHot - work,
    uphill: reversedHot - heat,
  };
}
