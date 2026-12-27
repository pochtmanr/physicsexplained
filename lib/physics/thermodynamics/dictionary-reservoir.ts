/**
 * Dictionary figures of wave 2, term set 3.
 *
 *   1. Heat reservoir: a gas expands against a piston while the only heat it
 *      can get comes from a block of finite heat capacity C. With no friction
 *      and one shared temperature, (C + C_V) dT = −P dV, so
 *      T = T₀ (V₀/V)^(R/(C + C_V)). C = 0 is the adiabat, C → ∞ the isotherm.
 *   2. Irreversible process: water warmed by N baths in turn, and the entropy
 *      that each transfer across a temperature difference makes.
 *   3. Free expansion beside a reversible isothermal and a reversible
 *      adiabatic expansion to the same volume.
 *
 * W is work done BY the gas, Q heat INTO it. SI units. React-free.
 */
import { MONATOMIC, R_GAS } from "./calorimetry";
import { adiabaticFinalTemperature, adiabaticWork, isothermalWork } from "./processes";
import { idealPressure, type PvPoint } from "./pv-plot";

// ── 1. A gas and a block of finite size ─────────────────────────────────────

/** Specific heat of copper, J/(kg·K); taken as constant. */
export const COPPER_HEAT = 385;

export interface BlockExpansion {
  /** Shared temperature of gas and block, K. */
  T: number;
  /** Pressure of the gas, Pa. */
  P: number;
  /** Work done by the gas so far, J. */
  W: number;
  /** Heat the block has given up, J. */
  Q: number;
}

/** One mole of monatomic gas expands from (T0, V0) to V, in contact with a block of heat capacity C (J/K). */
export function expandWithBlock(T0: number, V0: number, V: number, C: number): BlockExpansion {
  if (T0 <= 0 || V0 <= 0 || V <= 0) throw new RangeError("temperature and volumes must be positive");
  if (C < 0) throw new RangeError("heat capacity must not be negative");
  const T = T0 * Math.pow(V0 / V, R_GAS / (C + MONATOMIC.cv));
  // expm1 keeps the tiny drop of a large block exact.
  const drop = -T0 * Math.expm1((R_GAS / (C + MONATOMIC.cv)) * Math.log(V0 / V));
  return { T, P: idealPressure(1, T, V), W: (C + MONATOMIC.cv) * drop, Q: C * drop };
}

/** Points of that path, for a curve on the PV plane. */
export function blockPath(T0: number, V0: number, V: number, C: number, steps = 60): PvPoint[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const v = V0 + ((V - V0) * i) / steps;
    return { V: v, P: expandWithBlock(T0, V0, v, C).P };
  });
}

// ── 2. Water warmed by N baths ──────────────────────────────────────────────

export const WATER_WARMING = {
  /** 1 kg of water, J/K. */
  capacity: 4186,
  /** 20 °C and 100 °C, K. */
  from: 293.15,
  to: 373.15,
} as const;

/** Temperatures of the N baths, equally spaced, the last one at the final temperature, K. */
export function bathTemperatures(N: number): number[] {
  if (!Number.isInteger(N) || N < 1) throw new RangeError("N must be a positive integer");
  const { from, to } = WATER_WARMING;
  return Array.from({ length: N }, (_, i) => from + ((to - from) * (i + 1)) / N);
}

export interface WarmingLedger {
  /** Heat taken by the water, J. */
  heat: number;
  /** Entropy gained by the water, lost by the baths, and made in all, J/K. */
  water: number;
  baths: number;
  made: number;
}

/** The ledger when the water, warmed by N baths in turn, has reached temperature T (K). */
export function warmingLedger(N: number, T: number): WarmingLedger {
  const { capacity, from, to } = WATER_WARMING;
  if (T < from - 1e-9 || T > to + 1e-9) throw new RangeError("T lies outside the warming");
  let baths = 0;
  let low: number = from;
  for (const Tb of bathTemperatures(N)) {
    const high = Math.min(T, Tb);
    if (high <= low) break;
    baths += (capacity * (high - low)) / Tb;
    low = high;
  }
  const water = capacity * Math.log(T / from);
  return { heat: capacity * (T - from), water, baths, made: water - baths };
}

/** Temperature of the water a fraction f (0–1) of the way through the run, and the bath it stands in. */
export function warmingAt(N: number, f: number): { T: number; bath: number } {
  const { from, to } = WATER_WARMING;
  if (f >= 1) return { T: to, bath: N - 1 };
  const x = Math.max(0, f) * N;
  const bath = Math.min(N - 1, Math.floor(x));
  const step = (to - from) / N;
  // An exponential approach, cut off after four time constants and stretched to end on the bath.
  const part = (1 - Math.exp(-4 * (x - bath))) / (1 - Math.exp(-4));
  return { T: from + step * (bath + part), bath };
}

// ── 3. Three expansions to one volume ───────────────────────────────────────

export type ExpansionKind = "free" | "isothermal" | "adiabatic";

export interface ExpansionResult {
  W: number;
  Q: number;
  /** Final temperature (K) and pressure (Pa). */
  T: number;
  P: number;
  /** Entropy changes of the gas and of its surroundings, J/K. */
  dsGas: number;
  dsAround: number;
}

/** One mole of monatomic ideal gas taken from (T, V1) to V2. The last two kinds are reversible. */
export function expansionResult(kind: ExpansionKind, T: number, V1: number, V2: number): ExpansionResult {
  if (T <= 0 || V1 <= 0 || V2 <= 0) throw new RangeError("temperature and volumes must be positive");
  const spread = R_GAS * Math.log(V2 / V1);
  if (kind === "adiabatic") {
    const { gamma } = MONATOMIC;
    const T2 = adiabaticFinalTemperature(T, V1, V2, gamma);
    const W = adiabaticWork(idealPressure(1, T, V1), V1, V2, gamma);
    return { W, Q: 0, T: T2, P: idealPressure(1, T2, V2), dsGas: 0, dsAround: 0 };
  }
  const P = idealPressure(1, T, V2);
  if (kind === "free") return { W: 0, Q: 0, T, P, dsGas: spread, dsAround: 0 };
  const W = isothermalWork(1, T, V1, V2);
  return { W, Q: W, T, P, dsGas: spread, dsAround: -spread };
}
