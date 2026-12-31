/**
 * The water bench: one kilogram of a pure substance heated at constant
 * pressure, along the measured coexistence lines of phase-diagram.ts.
 *
 * Where it melts, boils or sublimates, and the latent heat of boiling, come
 * from those lines (Clapeyron's equation, L = T Δv dP/dT, with measured
 * densities). Between the lines the heat capacities are constants, so the heat
 * is a round number: within about 5 % for water up to a fifth of the critical
 * pressure (tested against the steam tables). Above that the heat capacity of a
 * real fluid climbs steeply and the lab gives no heat, see `heatKnown`.
 *
 * Carbon dioxide: densities on the liquid–vapour line from Span and Wagner,
 * J. Phys. Chem. Ref. Data 25, 1509 (1996), eqs. 3.14 and 3.15; heat of fusion
 * 9.019 kJ/mol and solid 54.55 J/(mol K) at 190 K (Wikipedia, "Carbon dioxide
 * (data page)"); liquid 1.95 and gas 0.91 kJ/(kg K) at the triple point (NIST
 * Chemistry WebBook).
 *
 * Units: K, Pa, J for the kilogram.
 */
import { P_ATM, pressureAtElevation } from "@/lib/physics/thermodynamics/clausius-clapeyron";
import { C_ICE, C_STEAM, C_WATER, L_FUSION } from "@/lib/physics/thermodynamics/phase-change";
import {
  LINES,
  boilingTemperature,
  meltingTemperature,
  sublimationTemperature,
  vapourPressure,
  type Substance,
} from "@/lib/physics/thermodynamics/phase-diagram";
import { latentHeatOfVaporisation } from "@/lib/physics/thermodynamics/water-saturation";

export { LINES, P_ATM, type Substance };

export const SUBSTANCE_IDS = ["water", "co2"] as const satisfies readonly Substance[];
/** How the pressure is chosen. */
export const PRESSURE_BY_IDS = ["altitude", "pressure"] as const;
export type PressureById = (typeof PRESSURE_BY_IDS)[number];

export interface HeatingSetup {
  substance: Substance;
  by: PressureById;
  /** Pa, in use when `by` is "pressure". */
  pressure: number;
  /** Metres above the sea, in use when `by` is "altitude". */
  altitude: number;
}

/** Pressure on the sample, Pa. */
export function pressureOf({ by, pressure, altitude }: Pick<HeatingSetup, "by" | "pressure" | "altitude">): number {
  return by === "pressure" ? pressure : pressureAtElevation(altitude);
}

interface Range {
  /** Where the heating starts and ends, K. */
  from: number;
  to: number;
  /** Lowest pressure the lab offers, Pa: the solid is still solid where the heating starts. */
  minPa: number;
  /** Edges of the map. */
  map: { T: readonly [number, number]; P: readonly [number, number] };
}

export const RANGE: Readonly<Record<Substance, Range>> = {
  water: { from: 210, to: 790, minPa: 20, map: { T: [153.15, 800], P: [10, 1e8] } },
  co2: { from: 145, to: 355, minPa: 2000, map: { T: [138.15, 360], P: [1000, 1e8] } },
};

/** kg/mol, J/(kg K) and J/kg. */
const CO2_MOLAR = 0.0440098;
export const HEATS: Readonly<Record<Substance, { solid: number; liquid: number; gas: number; fusion: number }>> = {
  water: { solid: C_ICE, liquid: C_WATER, gas: C_STEAM, fusion: L_FUSION },
  co2: { solid: 54.55 / CO2_MOLAR, liquid: 1950, gas: 910, fusion: 9019 / CO2_MOLAR },
};

const CO2_CRITICAL_DENSITY = 467.6;
const powers = (x: number, a: readonly number[], b: readonly number[]) => a.reduce((sum, c, i) => sum + c * x ** b[i], 0);

/** Densities of liquid and gaseous CO₂ in balance at `T`, kg/m³. */
export function co2Densities(T: number): { liquid: number; gas: number } {
  const x = 1 - T / LINES.co2.criticalK;
  return {
    liquid: CO2_CRITICAL_DENSITY * Math.exp(powers(x, [1.9245108, -0.62385555, -0.32731127, 0.39245142], [0.34, 1 / 2, 10 / 6, 11 / 6])),
    gas: CO2_CRITICAL_DENSITY * Math.exp(powers(x, [-1.7074879, -0.8227467, -4.6008549, -10.111178, -29.742252], [0.34, 1 / 2, 1, 7 / 3, 14 / 3])),
  };
}

/** Latent heat of boiling at `T`, J/kg. It falls to zero at the critical point. */
export function boilingHeat(substance: Substance, T: number): number {
  const line = LINES[substance];
  if (T >= line.criticalK) return 0;
  if (substance === "water") return latentHeatOfVaporisation(T);
  const h = 1e-3;
  const at = Math.min(Math.max(T, line.tripleK + h), line.criticalK - h);
  const slope = (vapourPressure("co2", at + h) - vapourPressure("co2", at - h)) / (2 * h);
  const { liquid, gas } = co2Densities(at);
  return at * (1 / gas - 1 / liquid) * slope;
}

/** Latent heat of sublimation at `T`, J/kg: melting and boiling at the triple point, brought to `T`. */
export function sublimationHeat(substance: Substance, T: number): number {
  const { tripleK } = LINES[substance];
  const c = HEATS[substance];
  return c.fusion + boilingHeat(substance, tripleK) + (c.gas - c.solid) * (T - tripleK);
}

export type LegKind = "solid" | "melting" | "liquid" | "boiling" | "sublimating" | "gas" | "fluid";

/** One stretch of the heating: heat and temperature at both ends. */
export interface Leg {
  kind: LegKind;
  q0: number;
  q1: number;
  T0: number;
  T1: number;
}

export interface Heating {
  substance: Substance;
  pressure: number;
  legs: Leg[];
  /** All the heat of the run, J. */
  total: number;
  /** Where the pressure line meets the coexistence lines, K; null where it does not. */
  melts: number | null;
  boils: number | null;
  sublimates: number | null;
}

/** Heat is given only below this share of the critical pressure. */
export const HEAT_KNOWN = 0.2;
export function heatKnown({ substance, pressure }: Pick<Heating, "substance" | "pressure">): boolean {
  return pressure <= HEAT_KNOWN * LINES[substance].criticalPa;
}

/** The whole run from solid to gas or fluid at one pressure. */
export function heat(substance: Substance, pressure: number): Heating {
  const { from, to } = RANGE[substance];
  const line = LINES[substance];
  const c = HEATS[substance];
  const melts = meltingTemperature(substance, pressure);
  const boils = boilingTemperature(substance, pressure);
  const sublimates = sublimationTemperature(substance, pressure);
  const legs: Leg[] = [];
  let q = 0;
  let T = from;
  const warm = (kind: LegKind, until: number, capacity: number) => {
    legs.push({ kind, q0: q, q1: q + capacity * (until - T), T0: T, T1: until });
    q += capacity * (until - T);
    T = until;
  };
  const change = (kind: LegKind, latent: number) => {
    legs.push({ kind, q0: q, q1: q + latent, T0: T, T1: T });
    q += latent;
  };
  if (sublimates !== null) {
    warm("solid", sublimates, c.solid);
    change("sublimating", sublimationHeat(substance, sublimates));
    warm("gas", to, c.gas);
  } else {
    warm("solid", melts ?? line.tripleK, c.solid);
    change("melting", c.fusion);
    if (boils !== null) {
      warm("liquid", boils, c.liquid);
      change("boiling", boilingHeat(substance, boils));
      warm("gas", to, c.gas);
    } else {
      warm("liquid", line.criticalK, c.liquid);
      warm("fluid", to, c.gas);
    }
  }
  return { substance, pressure, legs, total: q, melts, boils, sublimates };
}

export interface Moment {
  /** Which leg. */
  index: number;
  kind: LegKind;
  T: number;
  /** Heat so far, J. */
  q: number;
  /** Shares of the mass, together 1. */
  shares: { solid: number; liquid: number; gas: number; fluid: number };
}

const SHARES: Readonly<Record<LegKind, (part: number) => Partial<Moment["shares"]>>> = {
  solid: () => ({ solid: 1 }),
  melting: (part) => ({ solid: 1 - part, liquid: part }),
  liquid: () => ({ liquid: 1 }),
  boiling: (part) => ({ liquid: 1 - part, gas: part }),
  sublimating: (part) => ({ solid: 1 - part, gas: part }),
  gas: () => ({ gas: 1 }),
  fluid: () => ({ fluid: 1 }),
};

/** The sample after a share (0 to 1) of all the heat. */
export function momentAt({ legs, total }: Heating, share: number): Moment {
  const q = Math.min(1, Math.max(0, share)) * total;
  const index = Math.max(0, legs.findIndex((leg) => q <= leg.q1));
  const leg = legs[index];
  const part = leg.q1 > leg.q0 ? (q - leg.q0) / (leg.q1 - leg.q0) : 1;
  return {
    index,
    kind: leg.kind,
    T: leg.T0 + part * (leg.T1 - leg.T0),
    q,
    shares: { solid: 0, liquid: 0, gas: 0, fluid: 0, ...SHARES[leg.kind](part) },
  };
}

/** Share of the heat at which the sample is at `T`; where it stands still, the middle of the change. */
export function shareAt({ legs, total }: Heating, T: number, slack = 0): number {
  const still = legs.find((leg) => leg.T0 === leg.T1 && Math.abs(leg.T0 - T) <= slack);
  if (still) return (still.q0 + still.q1) / 2 / total;
  if (T <= legs[0].T0) return 0;
  const leg = legs.find(({ T0, T1 }) => T1 > T0 && T <= T1);
  return leg ? (leg.q0 + ((T - leg.T0) / (leg.T1 - leg.T0)) * (leg.q1 - leg.q0)) / total : 1;
}
