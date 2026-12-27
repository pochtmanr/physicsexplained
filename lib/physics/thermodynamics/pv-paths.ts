/**
 * FIG.07 WORK AND PV DIAGRAMS — work and heat along paths of an ideal gas.
 *
 * - One leg between two states: W = ∫P dV in closed form, ΔU = (C_V/R)·Δ(PV)
 *   and Q = ΔU + W. ΔU depends on the end states only; W and Q on the leg.
 * - Broken straight-line paths and closed loops, as sums of such legs.
 * - A change of volume at constant temperature made in N steps, each against
 *   the constant outside pressure at which it ends. For N → ∞ the work tends
 *   to the reversible value nRT ln(V₂/V₁).
 *
 * Sign convention: W is work done BY the gas, Q is heat INTO the gas, so
 * ΔU = Q − W. SI units (m³, Pa, K, J). React-free.
 */
import { MONATOMIC, R_GAS } from "@/lib/physics/thermodynamics/calorimetry";
import {
  adiabaticFinalPressure,
  adiabaticWork,
  isothermalWork,
} from "@/lib/physics/thermodynamics/processes";
import {
  idealPressure,
  idealTemperature,
  type ProcessKind,
  type PvPoint,
} from "@/lib/physics/thermodynamics/pv-plot";

/** The gas of every figure on the page: 1 mol, monatomic, starting at 300 K and 10 L. */
export const GAS_N = 1;
export const GAS_T = 300;
export const GAS_V = 0.01;
/** C_V/R of a monatomic gas, 3/2. */
export const GAS_CV_OVER_R = MONATOMIC.cv / R_GAS;

/** State of n moles of ideal gas at temperature T in volume V. */
export function gasState(T: number, V: number, n = GAS_N): PvPoint {
  return { V, P: idealPressure(n, T, V) };
}

export const START: PvPoint = gasState(GAS_T, GAS_V);

/** What crosses the boundary on one leg. */
export interface Ledger {
  /** Work done by the gas, J. */
  W: number;
  /** Heat into the gas, J. */
  Q: number;
  /** Change of internal energy, J. */
  dU: number;
}

/** ΔU between two states of an ideal gas: (C_V/R)·(P₂V₂ − P₁V₁). */
export function energyChange(a: PvPoint, b: PvPoint, cvOverR = GAS_CV_OVER_R): number {
  return cvOverR * (b.P * b.V - a.P * a.V);
}

/**
 * One of the four named processes from `start`. `target` is the final volume,
 * or the final pressure for an isochore.
 */
export function processOutcome(
  kind: ProcessKind,
  start: PvPoint,
  target: number,
  n = GAS_N,
  cvOverR = GAS_CV_OVER_R,
): Ledger & { end: PvPoint; T: number } {
  const T1 = idealTemperature(n, start.P, start.V);
  let end: PvPoint;
  let W: number;
  if (kind === "isochoric") {
    end = { V: start.V, P: target };
    W = 0;
  } else if (kind === "isobaric") {
    end = { V: target, P: start.P };
    W = start.P * (target - start.V);
  } else if (kind === "isothermal") {
    end = { V: target, P: (start.P * start.V) / target };
    W = isothermalWork(n, T1, start.V, target);
  } else {
    const gamma = 1 + 1 / cvOverR;
    end = { V: target, P: adiabaticFinalPressure(start.P, start.V, target, gamma) };
    W = adiabaticWork(start.P, start.V, target, gamma);
  }
  // Exact by definition; written out so that rounding never shows "−0 J".
  const dU = kind === "isothermal" ? 0 : energyChange(start, end, cvOverR);
  const Q = kind === "adiabatic" ? 0 : dU + W;
  return { end, T: idealTemperature(n, end.P, end.V), W, Q, dU };
}

/** A straight leg on the PV plane: the work is the trapezium under it. */
export function straightLeg(a: PvPoint, b: PvPoint, cvOverR = GAS_CV_OVER_R): Ledger {
  const W = ((a.P + b.P) / 2) * (b.V - a.V);
  const dU = energyChange(a, b, cvOverR);
  return { W, Q: dU + W, dU };
}

/** Sum over a path of straight legs through the given states. */
export function pathLedger(states: readonly PvPoint[], cvOverR = GAS_CV_OVER_R): Ledger {
  const sum: Ledger = { W: 0, Q: 0, dU: 0 };
  for (let i = 1; i < states.length; i++) {
    const leg = straightLeg(states[i - 1], states[i], cvOverR);
    sum.W += leg.W;
    sum.Q += leg.Q;
    sum.dU += leg.dU;
  }
  return sum;
}

/** The two states joined in FIG.07b: 300 K in 10 L, 450 K in 25 L. */
export const PATH_A: PvPoint = START;
export const PATH_B: PvPoint = gasState(450, 0.025);
/** Corner of the fixed path: the pressure drops first, then the gas expands. */
export const PATH_D: PvPoint = { V: PATH_A.V, P: PATH_B.P };

/** Corners of a cycle of two constant-pressure and two constant-volume legs. */
export function rectangleCycle(vLow: number, vHigh: number, pLow: number, pHigh: number, clockwise = true): PvPoint[] {
  const a = { V: vLow, P: pHigh };
  const b = { V: vHigh, P: pHigh };
  const c = { V: vHigh, P: pLow };
  const d = { V: vLow, P: pLow };
  return clockwise ? [a, b, c, d] : [a, d, c, b];
}

/** Legs of a closed loop with the heat taken in, the heat given out and the net work. */
export function cycleLedger(loop: readonly PvPoint[], cvOverR = GAS_CV_OVER_R) {
  const legs = loop.map((a, i) => straightLeg(a, loop[(i + 1) % loop.length], cvOverR));
  return {
    legs,
    heatIn: legs.reduce((s, l) => s + Math.max(0, l.Q), 0),
    heatOut: legs.reduce((s, l) => s + Math.max(0, -l.Q), 0),
    net: legs.reduce((s, l) => s + l.W, 0),
  };
}

/** Point a fraction `f` of the way along a straight leg. */
export function alongLeg(a: PvPoint, b: PvPoint, f: number): PvPoint {
  return { V: a.V + (b.V - a.V) * f, P: a.P + (b.P - a.P) * f };
}

// ── The same change in N steps ──────────────────────────────────────────────

/** Volumes between the steps, V₀ … V_N, in equal ratios. */
export function stepVolumes(V1: number, V2: number, N: number): number[] {
  if (V1 <= 0 || V2 <= 0) throw new RangeError("volumes must be positive");
  if (!Number.isInteger(N) || N < 1) throw new RangeError("N must be a positive integer");
  return Array.from({ length: N + 1 }, (_, i) => V1 * Math.pow(V2 / V1, i / N));
}

/**
 * Work by the gas when the outside pressure is changed in N equal ratios and
 * the gas returns to temperature T after each: W_N = N·nRT·[1 − (V₁/V₂)^(1/N)].
 * N = 1 gives P₂(V₂ − V₁). Never more than the reversible work.
 */
export function steppedWork(n: number, T: number, V1: number, V2: number, N: number): number {
  if (V1 <= 0 || V2 <= 0) throw new RangeError("volumes must be positive");
  return N * n * R_GAS * T * (1 - Math.pow(V1 / V2, 1 / N));
}

/** Where the run in steps stands at time t of a run of length `duration`. */
export function stepClock(t: number, N: number, duration: number): { done: number; part: number } {
  const lead = 0.05 * duration;
  const slot = (duration - 2 * lead) / N;
  const jump = Math.min(0.045 * duration, 0.6 * slot);
  if (t <= lead) return { done: 0, part: 0 };
  const i = Math.floor((t - lead) / slot);
  if (i >= N) return { done: N, part: 0 };
  const part = (t - lead - i * slot) / jump;
  return part >= 1 ? { done: i + 1, part: 0 } : { done: i, part };
}
