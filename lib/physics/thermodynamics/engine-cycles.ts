/**
 * FIG.10 ENGINE CYCLES — the air-standard Otto and Diesel cycles, the four
 * strokes of a piston engine, and two engines in series.
 *
 * Air-standard means: a fixed charge of air (ideal gas, γ = 1.4) goes round a
 * closed loop; the fuel is replaced by heat from outside, and the exchange of
 * burnt gas for fresh by cooling at constant volume. The Otto numbers equal
 * those of the Gas Lab, which uses the same relations.
 *
 * SI units. Q is heat into the gas, W work by the gas. No React.
 */
import { DIATOMIC, R_GAS, adiabaticFinalPressure, adiabaticFinalTemperature, adiabaticWork } from "./processes";
import { idealPressure, idealTemperature, type PvPoint } from "./pv-plot";

export const AIR = { gamma: DIATOMIC.gamma, cv: DIATOMIC.cv, cp: DIATOMIC.cv + R_GAS };

/** The charge at the start of the compression: one litre of air at 300 K and 1 bar. */
export const CHARGE = { V: 1e-3, P: 1e5, T: 300 };
export const CHARGE_MOLES = (CHARGE.P * CHARGE.V) / (R_GAS * CHARGE.T);

export type EngineKind = "otto" | "diesel";

/** η = 1 − r^(1−γ). `r` is a ratio of volumes, V₁/V₂. */
export function ottoEfficiency(r: number, gamma = AIR.gamma): number {
  if (r < 1) throw new RangeError("the compression ratio is at least 1");
  return 1 - r ** (1 - gamma);
}

/** η = 1 − r^(1−γ)·(ρ^γ − 1)/(γ(ρ − 1)). `cutoff` = V₃/V₂; at ρ → 1 this is the Otto value. */
export function dieselEfficiency(r: number, cutoff: number, gamma = AIR.gamma): number {
  if (cutoff < 1) throw new RangeError("the cut-off ratio is at least 1");
  if (cutoff === 1) return ottoEfficiency(r, gamma);
  return 1 - (r ** (1 - gamma) * (cutoff ** gamma - 1)) / (gamma * (cutoff - 1));
}

export interface PistonState extends PvPoint {
  T: number;
}

export interface PistonCycle {
  kind: EngineKind;
  /** 1 before and 2 after the compression, 3 after the heating, 4 after the expansion. */
  states: readonly [PistonState, PistonState, PistonState, PistonState];
  heatIn: number;
  heatOut: number;
  net: number;
  efficiency: number;
}

function closeCycle(kind: EngineKind, s2: PistonState, s3: PistonState, heatIn: number, workHeating: number): PistonCycle {
  const n = CHARGE_MOLES;
  const { gamma, cv } = AIR;
  const s1: PistonState = { ...CHARGE };
  const s4: PistonState = {
    V: s1.V,
    P: adiabaticFinalPressure(s3.P, s3.V, s1.V, gamma),
    T: adiabaticFinalTemperature(s3.T, s3.V, s1.V, gamma),
  };
  const net = adiabaticWork(s1.P, s1.V, s2.V, gamma) + workHeating + adiabaticWork(s3.P, s3.V, s4.V, gamma);
  return { kind, states: [s1, s2, s3, s4], heatIn, heatOut: n * cv * (s4.T - s1.T), net, efficiency: net / heatIn };
}

function compressed(r: number): PistonState {
  const V = CHARGE.V / r;
  return {
    V,
    P: adiabaticFinalPressure(CHARGE.P, CHARGE.V, V, AIR.gamma),
    T: adiabaticFinalTemperature(CHARGE.T, CHARGE.V, V, AIR.gamma),
  };
}

/** Otto cycle of the standard charge: compression ratio `r`, heat `Q` (J) added at constant volume. */
export function ottoCycle(r: number, Q: number): PistonCycle {
  const s2 = compressed(r);
  const T = s2.T + Q / (CHARGE_MOLES * AIR.cv);
  return closeCycle("otto", s2, { V: s2.V, T, P: idealPressure(CHARGE_MOLES, T, s2.V) }, Q, 0);
}

/** Diesel cycle of the standard charge: heat is added at constant pressure until V₃ = ρ·V₂. */
export function dieselCycle(r: number, cutoff: number): PistonCycle {
  const s2 = compressed(r);
  const s3 = { V: s2.V * cutoff, P: s2.P, T: s2.T * cutoff };
  return closeCycle("diesel", s2, s3, CHARGE_MOLES * AIR.cp * (s3.T - s2.T), s2.P * (s3.V - s2.V));
}

/** The loop as points to draw, starting and ending at state 1. Volume steps are geometric, so the steep ends stay smooth. */
export function cycleOutline(cycle: PistonCycle, steps = 60): PvPoint[] {
  const [s1, s2, s3, s4] = cycle.states;
  const adiabat = (a: PvPoint, b: PvPoint) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const V = a.V * (b.V / a.V) ** (i / steps);
      return { V, P: adiabaticFinalPressure(a.P, a.V, V, AIR.gamma) };
    });
  return [...adiabat(s1, s2), ...adiabat(s3, s4), { V: s1.V, P: s1.P }];
}

// ── The four strokes ────────────────────────────────────────────────────────

/** Length of the connecting rod in units of the crank radius. */
export const ROD = 3.5;

/** Height of the piston below its highest place, 0 (top) to 1 (bottom), at crank angle θ (rad). */
export function pistonDepth(theta: number): number {
  return (1 + ROD - Math.cos(theta) - Math.sqrt(ROD * ROD - Math.sin(theta) ** 2)) / 2;
}

export type Stage = "intake" | "compression" | "burn" | "power" | "release" | "exhaust";

/** Seconds of the figure's clock given to each stage. The two halts belong to the constant-volume legs. */
const SLOTS: Record<EngineKind, readonly (readonly [Stage, number])[]> = {
  otto: [["intake", 2], ["compression", 2], ["burn", 0.8], ["power", 2], ["release", 0.8], ["exhaust", 2]],
  diesel: [["intake", 2], ["compression", 2], ["burn", 0.8], ["power", 2], ["release", 0.8], ["exhaust", 2]],
};
export const FOUR_STROKE_SECONDS = 9.6;

export interface StrokeState extends PvPoint {
  stage: Stage;
  /** Crank angle since the start of the intake, degrees, 0 to 720. */
  angle: number;
  /** Temperature of the gas, K; null while burnt gas streams out. */
  T: number | null;
  intakeOpen: boolean;
  exhaustOpen: boolean;
}

/** Crank angle (rad, 0 to π) at which the piston has gone down the fraction `depth` of its stroke. */
export function angleAtDepth(depth: number): number {
  let lo = 0;
  let hi = Math.PI;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (pistonDepth(mid) < depth) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** The engine at time `t` of its two turns: where the piston is, what the valves do, and the state of the gas. */
export function fourStroke(cycle: PistonCycle, t: number): StrokeState {
  const [s1, s2, s3, s4] = cycle.states;
  const slots = SLOTS[cycle.kind];
  let i = 0;
  let rest = Math.min(Math.max(t, 0), FOUR_STROKE_SECONDS);
  while (i < slots.length - 1 && rest >= slots[i][1]) rest -= slots[i++][1];
  const [stage, length] = slots[i];
  const f = Math.min(1, rest / length);
  // The Diesel fuel burns while the piston goes down as far as the cut-off.
  const cut = cycle.kind === "diesel" ? angleAtDepth((s3.V - s2.V) / (s1.V - s2.V)) / Math.PI : 0;
  const turn = { intake: f, compression: 1 + f, burn: 2 + cut * f, power: 2 + cut + (1 - cut) * f, release: 3, exhaust: 3 + f }[stage];
  const angle = turn * 180;
  const V = s2.V + (s1.V - s2.V) * pistonDepth(turn * Math.PI);
  let P: number = CHARGE.P;
  let T: number | null = CHARGE.T;
  if (stage === "compression") P = adiabaticFinalPressure(s1.P, s1.V, V, AIR.gamma);
  if (stage === "burn") P = s2.P + (s3.P - s2.P) * f;
  if (stage === "power") P = adiabaticFinalPressure(s3.P, s3.V, V, AIR.gamma);
  if (stage === "compression" || stage === "burn" || stage === "power") T = idealTemperature(CHARGE_MOLES, P, V);
  if (stage === "release") P = s4.P + (s1.P - s4.P) * f;
  if (stage === "release" || stage === "exhaust") T = null;
  return { stage, angle, V, P, T, intakeOpen: stage === "intake", exhaustOpen: stage === "release" || stage === "exhaust" };
}

// ── Two engines in series ───────────────────────────────────────────────────

export interface CombinedCycle {
  /** Shares of the heat supplied to the first engine. */
  first: number;
  passed: number;
  second: number;
  rejected: number;
  total: number;
}

/** The second engine runs on all the heat the first gives out: η = η₁ + η₂ − η₁η₂. */
export function combinedCycle(eta1: number, eta2: number): CombinedCycle {
  const passed = 1 - eta1;
  const second = eta2 * passed;
  return { first: eta1, passed, second, rejected: passed - second, total: eta1 + second };
}
