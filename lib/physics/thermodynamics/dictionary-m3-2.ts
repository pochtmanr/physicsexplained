/**
 * Maths of the figures that only dictionary articles of wave 3, term set 2, use:
 * isentropic process, Diesel cycle, Rankine cycle.
 *
 * SI units (K, Pa, m³, J). Q is heat into the gas, W work by the gas. No React.
 */
import { AIR } from "./engine-cycles";
import { boilingTemperature } from "./phase-diagram";
import { R_GAS } from "./processes";
import { saturation, superheatedSteam, type RankineCycle } from "./steam";

// ── A piston that rubs ──────────────────────────────────────────────────────

/** One mole of air at 300 K in 10 litres, in a cylinder that lets no heat through. */
export const RUB_START = { n: 1, T: 300, V: 0.01 };

export interface RubbingPiston {
  T: number;
  /** Work that reaches the outside, J. */
  W: number;
  /** Entropy made inside, J/K. No heat crosses the wall, so this is the whole change. */
  dS: number;
}

/**
 * Slow expansion to `ratio` times the volume without heat. The fraction `share`
 * of the gas's push reaches the outside; the rest is lost to rubbing, which
 * warms the gas. dU = −share·P·dV gives T·V^(share·(γ−1)) = const and
 * ΔS = nR·ln(ratio)·(1 − share). share = 1 is isentropic; share = 0 ends in the
 * same state as a free expansion.
 */
export function rubbingPiston(share: number, ratio: number): RubbingPiston {
  if (share < 0 || share > 1) throw new RangeError("share must lie between 0 and 1");
  if (ratio < 1) throw new RangeError("the gas expands: ratio is at least 1");
  const { n, T: T1 } = RUB_START;
  const T = T1 * ratio ** (-share * (AIR.gamma - 1));
  return { T, W: n * AIR.cv * (T1 - T), dS: n * R_GAS * Math.log(ratio) * (1 - share) };
}

// ── Compressor and turbine ──────────────────────────────────────────────────

export type Machine = "turbine" | "compressor";

/** Specific heat at constant pressure and gas constant of dry air (28.9647 g/mol), J/(kg·K). */
const AIR_KG = 0.0289647;
export const AIR_CP = AIR.cp / AIR_KG;
export const AIR_R = R_GAS / AIR_KG;
/** Temperature of the air going in, K. */
export const MACHINE_INLET: Record<Machine, number> = { turbine: 1200, compressor: 300 };
/** The entropy of air at this temperature and at the low pressure is called zero, K. */
const S_ZERO_T = 300;

/** Entropy of a kilogram of air, J/(kg·K); `p` is a multiple of the low pressure. */
export const airEntropy = (T: number, p: number) => AIR_CP * Math.log(T / S_ZERO_T) - AIR_R * Math.log(p);

export interface MachineStep {
  /** Temperature in, out, and out of a perfect machine, K. */
  T1: number;
  T2: number;
  T2s: number;
  s1: number;
  s2: number;
  /** Work per kilogram, a positive amount: delivered by a turbine, taken by a compressor. J/kg. */
  work: number;
  idealWork: number;
  dS: number;
}

/**
 * Air flowing steadily through a machine without heat between two pressures of
 * ratio `r`. `efficiency` is the isentropic efficiency: actual over ideal work
 * in a turbine, ideal over actual in a compressor.
 */
export function machineStep(machine: Machine, r: number, efficiency: number): MachineStep {
  if (r < 1) throw new RangeError("the pressure ratio is at least 1");
  if (!(efficiency > 0 && efficiency <= 1)) throw new RangeError("efficiency must be in (0, 1]");
  const T1 = MACHINE_INLET[machine];
  const x = r ** ((AIR.gamma - 1) / AIR.gamma);
  const turbine = machine === "turbine";
  const T2s = turbine ? T1 / x : T1 * x;
  const T2 = turbine ? T1 - efficiency * (T1 - T2s) : T1 + (T2s - T1) / efficiency;
  const s1 = airEntropy(T1, turbine ? r : 1);
  const s2 = airEntropy(T2, turbine ? 1 : r);
  return { T1, T2, T2s, s1, s2, work: AIR_CP * Math.abs(T2 - T1), idealWork: AIR_CP * Math.abs(T2s - T1), dS: s2 - s1 };
}

// ── Lighting fuel by compression ────────────────────────────────────────────

/** Autoignition temperature of diesel oil in open air, K (210 °C). */
export const DIESEL_AUTOIGNITION = 483.15;
/**
 * Air temperature in the Ignition Quality Tester, K (about 575 °C, at 21 bar):
 * there a spray of diesel oil lights within milliseconds, as an engine needs.
 */
export const QUICK_IGNITION = 848.15;

/**
 * Temperature of air after compression by the volume ratio `r`:
 * T₂ = T₁·r^(m−1). m = 1.4 without heat loss; a lower m stands for heat that
 * leaks into cold walls on the way.
 */
export function compressedAirTemperature(T1: number, r: number, m: number = AIR.gamma): number {
  if (r < 1) throw new RangeError("the compression ratio is at least 1");
  return T1 * r ** (m - 1);
}

/** Compression ratio at which the air reaches `T`. */
export const ratioToReach = (T: number, T1: number, m: number = AIR.gamma) => (T / T1) ** (1 / (m - 1));

// ── One kilogram of water on its way round a steam plant ────────────────────

export type PlantPart = "pump" | "boiler" | "turbine" | "condenser";
export type WaterForm = "water" | "mixture" | "steam";

const PART_SECONDS: readonly (readonly [PlantPart, number])[] = [
  ["pump", 2],
  ["boiler", 7],
  ["turbine", 3],
  ["condenser", 4],
];
export const PLANT_SECONDS = 16;

export interface PlantState {
  part: PlantPart;
  /** How far through the part, 0 to 1. */
  f: number;
  T: number;
  P: number;
  form: WaterForm;
  /** Share of vapour by mass. */
  vapour: number;
  /** Heat taken in, work delivered (pump work counts negative) and heat given up so far, J/kg. */
  heatIn: number;
  work: number;
  heatOut: number;
}

/** Root of a rising function on [lo, hi], by bisection. */
function solve(fn: (x: number) => number, target: number, lo: number, hi: number): number {
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (fn(mid) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Water or steam of entropy `s` at pressure `P`: temperature, enthalpy, share of vapour. */
export function steamAtEntropy(P: number, s: number): { T: number; h: number; vapour: number } {
  const boil = saturation(boilingTemperature("water", P) ?? Number.NaN);
  if (s <= boil.sVapour) {
    const x = (s - boil.sLiquid) / (boil.sVapour - boil.sLiquid);
    return { T: boil.T, h: boil.hLiquid + x * (boil.hVapour - boil.hLiquid), vapour: x };
  }
  const T = solve((t) => superheatedSteam(t, P).s, s, boil.T, 1073.15);
  return { T, h: superheatedSteam(T, P).h, vapour: 1 };
}

const formOf = (x: number): WaterForm => (x <= 0 ? "water" : x >= 1 ? "steam" : "mixture");

/** Heated or cooled at constant pressure `P` to enthalpy `h`. */
function atEnthalpy(P: number, boilT: number, h: number, hottest: number): { T: number; vapour: number } {
  const sat = saturation(boilT);
  if (h < sat.hLiquid) return { T: solve((t) => saturation(t).hLiquid, h, 273.16, boilT), vapour: 0 };
  if (h <= sat.hVapour) return { T: boilT, vapour: (h - sat.hLiquid) / (sat.hVapour - sat.hLiquid) };
  return { T: solve((t) => superheatedSteam(t, P).h, h, boilT, Math.max(hottest, boilT)), vapour: 1 };
}

/** The kilogram of water at time `t` (0 to PLANT_SECONDS). Energy passes at a steady rate inside each part. */
export function plantState(cycle: RankineCycle, t: number): PlantState {
  let i = 0;
  let rest = Math.min(Math.max(t, 0), PLANT_SECONDS);
  while (i < PART_SECONDS.length - 1 && rest >= PART_SECONDS[i][1]) rest -= PART_SECONDS[i++][1];
  const [part, length] = PART_SECONDS[i];
  const f = Math.min(1, rest / length);
  const [s1, s2, s3, s4] = cycle.states;
  if (part === "pump") {
    return { part, f, T: s1.T, P: s1.P + f * (s2.P - s1.P), form: "water", vapour: 0, heatIn: 0, work: -f * cycle.pumpWork, heatOut: 0 };
  }
  if (part === "boiler") {
    const at = atEnthalpy(s2.P, cycle.boilT, s2.h + f * cycle.heatIn, s3.T);
    return { part, f, T: at.T, P: s2.P, form: formOf(at.vapour), vapour: at.vapour, heatIn: f * cycle.heatIn, work: -cycle.pumpWork, heatOut: 0 };
  }
  if (part === "turbine") {
    const h = s3.h - f * cycle.turbineWork;
    const logP = solve((x) => steamAtEntropy(Math.exp(x), s3.s).h, h, Math.log(s4.P), Math.log(s3.P));
    const at = steamAtEntropy(Math.exp(logP), s3.s);
    return {
      part, f, T: at.T, P: Math.exp(logP), form: at.vapour > 0.9999 ? "steam" : "mixture", vapour: at.vapour,
      heatIn: cycle.heatIn, work: f * cycle.turbineWork - cycle.pumpWork, heatOut: 0,
    };
  }
  const at = atEnthalpy(s4.P, s1.T, s4.h - f * cycle.heatOut, s4.T);
  const vapour = f === 1 ? 0 : at.vapour;
  return { part, f, T: at.T, P: s4.P, form: formOf(vapour), vapour, heatIn: cycle.heatIn, work: cycle.net, heatOut: f * cycle.heatOut };
}
