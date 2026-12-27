/**
 * Maths of the dictionary figures of wave 3, term set 3: heat lifted from cold
 * to hot, a gas that must come back, an overbalanced wheel, the Clausius sum
 * round a cycle, and the price of undoing a mixture.
 *
 * Temperatures in kelvin, energies in joules, entropies in J/K, angles in radians.
 */

import { g_SI } from "@/lib/physics/constants";
import { R_GAS } from "./entropy";

// ---- Clausius statement ------------------------------------------------------

export interface LiftLedger {
  /** Heat that arrives at the hot side: the heat lifted plus the work. */
  delivered: number;
  dsCold: number;
  dsHot: number;
  dsTotal: number;
  /** Least work that lifts this heat between these temperatures. */
  leastWork: number;
  allowed: boolean;
}

/** `heat` is taken from a cold body and delivered, with the `work`, to a hot one. */
export function liftLedger(heat: number, tCold: number, tHot: number, work: number): LiftLedger {
  const delivered = heat + work;
  const dsCold = -heat / tCold;
  const dsHot = delivered / tHot;
  const leastWork = Math.max(0, heat * (tHot / tCold - 1));
  return { delivered, dsCold, dsHot, dsTotal: dsCold + dsHot, leastWork, allowed: work >= leastWork - 1e-9 };
}

// ---- Kelvin–Planck statement -------------------------------------------------

export interface ReturnCycle {
  /** Heat taken in, and work done, on the way out at `tHot`. */
  heatIn: number;
  /** Work put back, and heat given off, on the way home at `tBack`. */
  workBack: number;
  net: number;
  share: number;
}

/**
 * One mole of ideal gas expands at `tHot` to `ratio` times its volume and is
 * compressed again at `tBack`. The heat it gives off while cooling at constant
 * volume is stored and returned to it (a perfect regenerator, Stirling's idea).
 */
export function returnCycle(tHot: number, tBack: number, ratio: number): ReturnCycle {
  const heatIn = R_GAS * tHot * Math.log(ratio);
  const workBack = R_GAS * tBack * Math.log(ratio);
  return { heatIn, workBack, net: heatIn - workBack, share: 1 - tBack / tHot };
}

/** Pressure of one mole of ideal gas, Pa. */
export const molarPressure = (T: number, volume: number) => (R_GAS * T) / volume;

// ---- Perpetual motion of the first kind --------------------------------------

export const WHEEL = { mass: 1, radius: 0.5, arm: 0.25 } as const;
const TURN = 2 * Math.PI;
const wrap = (a: number) => ((a % TURN) + TURN) % TURN;

/**
 * Direction of a hinged arm on a slowly turning wheel, clockwise from straight
 * up. `phi` is the place of its hinge, measured the same way. A stop lets the
 * arm lie anywhere between straight out from the rim and folded back by `fold`.
 * It stays folded until it has passed the upright, then falls outwards.
 */
export function armDirection(phi: number, fold: number): number {
  const p = wrap(phi);
  if (p < fold) return p - fold;
  if (p <= Math.PI) return p;
  if (p <= Math.PI + fold) return Math.PI;
  return p - fold;
}

export interface WheelWeight {
  /** Place relative to the axle, m; x is positive on the side that goes down. */
  hinge: { x: number; y: number };
  x: number;
  y: number;
  /** Turning effect of the weight, N·m, positive when it helps the wheel on. */
  torque: number;
}

/** The weights of a wheel with `count` arms, turned clockwise by `angle`. */
export function wheelWeights(count: number, fold: number, angle: number): WheelWeight[] {
  const { mass, radius, arm } = WHEEL;
  return Array.from({ length: count }, (_, i) => {
    const phi = angle + (i * TURN) / count;
    const a = armDirection(phi, fold);
    const hinge = { x: radius * Math.sin(phi), y: radius * Math.cos(phi) };
    const x = hinge.x + arm * Math.sin(a);
    return { hinge, x, y: hinge.y + arm * Math.cos(a), torque: mass * g_SI * x };
  });
}

/** Turning effect of all the weights together, N·m. */
export const wheelTorque = (count: number, fold: number, angle: number) =>
  wheelWeights(count, fold, angle).reduce((sum, w) => sum + w.torque, 0);

/** Energy the weights lose in their falls during one slow turn, J: it has to be supplied. */
export const wheelLoss = (count: number, fold: number) =>
  count * WHEEL.mass * g_SI * WHEEL.arm * (1 - Math.cos(fold));

/** Turning effect averaged over a whole turn, N·m: never above zero. */
export const wheelMeanTorque = (count: number, fold: number) => -wheelLoss(count, fold) / TURN;

// ---- Clausius inequality -----------------------------------------------------

export interface GapCycle {
  /** Temperatures of the gas while it takes in and gives off heat. */
  gasHot: number;
  gasCold: number;
  rejected: number;
  work: number;
  /** Heat over temperature, added up round the cycle. */
  sumGas: number;
  sumReservoirs: number;
  made: number;
  workLost: number;
}

/**
 * A gas runs a Carnot cycle between `tHot − gap` and `tCold + gap`, while the
 * reservoirs stand at `tHot` and `tCold`. The gap drives the heat across.
 */
export function gapCycle(heat: number, tHot: number, tCold: number, gap: number): GapCycle {
  const gasHot = tHot - gap;
  const gasCold = tCold + gap;
  const rejected = (heat * gasCold) / gasHot;
  const sumReservoirs = heat / tHot - rejected / tCold;
  return {
    gasHot,
    gasCold,
    rejected,
    work: heat - rejected,
    sumGas: heat / gasHot - rejected / gasCold,
    sumReservoirs,
    made: -sumReservoirs,
    workLost: -sumReservoirs * tCold,
  };
}

/** Running total of heat over temperature after `passed` joules have crossed, in and then out. */
export function runningSum(cycle: GapCycle, heat: number, tIn: number, tOut: number, passed: number): number {
  const inward = Math.min(passed, heat);
  const outward = Math.min(Math.max(0, passed - heat), cycle.rejected);
  return inward / tIn - outward / tOut;
}

// ---- Entropy of mixing -------------------------------------------------------

/** Entropy of mixing per mole of an ideal mixture with these mole fractions, J/(mol·K). */
export function mixingEntropyPerMole(fractions: readonly number[]): number {
  const total = fractions.reduce((a, b) => a + b, 0);
  return -R_GAS * fractions.reduce((sum, f) => (f > 0 ? sum + (f / total) * Math.log(f / total) : sum), 0);
}

/** Least work that separates a two-part ideal mixture completely, J per mole of the part with share `x`. */
export const separationWork = (x: number, T: number) => (T * mixingEntropyPerMole([x, 1 - x])) / x;
