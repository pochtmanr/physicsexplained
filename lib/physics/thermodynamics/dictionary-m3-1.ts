/**
 * Maths of the figures made for the dictionary terms heat-engine,
 * working-substance, efficiency and carnot-efficiency.
 *
 * Heats and works of a whole engine are positive amounts. SI units. React-free.
 */
import { AIR } from "./engine-cycles";
import { STANDARD_ATMOSPHERE } from "./loaded-piston";
import { g_SI } from "@/lib/physics/constants";
import { R_GAS, carnotEfficiency } from "./carnot";
import { saturation } from "./steam";
import { saturatedVapourDensity } from "./water-saturation";

// ---- A heat engine that lifts loads ----------------------------------------

/** Air under a piston of 100 cm² with stops 10 cm above the bottom; the room is at 300 K and 1 atm. */
export const LIFTER = { area: 0.01, rest: 0.1, room: 300, outside: STANDARD_ATMOSPHERE } as const;

export interface GasPoint {
  /** Volume, m³; pressure, Pa; temperature, K. */
  V: number;
  P: number;
  T: number;
}

export interface LiftingCycle {
  /** 0 cold, load just put on; 1 lifts off; 2 top; 3 cooled, about to sink. */
  corners: [GasPoint, GasPoint, GasPoint, GasPoint];
  /** Heat taken in while the gas is on the flame, heat given to the cold body, net work, J. */
  heatIn: number;
  heatOut: number;
  work: number;
  efficiency: number;
  /** Carnot limit between the hottest and the coldest temperature of the gas. */
  limit: number;
}

/**
 * One lap: heat with the load held by the stops, lift it by `lift` metres,
 * slide it off, cool at the upper stops, sink back. The loop on the P–V plane
 * is a rectangle whose area is exactly m·g·lift.
 */
export function liftingCycle(mass: number, lift: number): LiftingCycle {
  if (mass < 0 || lift <= 0) throw new RangeError("need mass >= 0 and lift > 0");
  const P0 = LIFTER.outside;
  const P1 = P0 + (mass * g_SI) / LIFTER.area;
  const V1 = LIFTER.area * LIFTER.rest;
  const V2 = LIFTER.area * (LIFTER.rest + lift);
  const point = (V: number, P: number): GasPoint => ({ V, P, T: (LIFTER.room * P * V) / (P0 * V1) });
  const cv = AIR.cv / R_GAS;
  const cp = AIR.cp / R_GAS;
  const heatIn = cv * V1 * (P1 - P0) + cp * P1 * (V2 - V1);
  const heatOut = cv * V2 * (P1 - P0) + cp * P0 * (V2 - V1);
  const corners: LiftingCycle["corners"] = [point(V1, P0), point(V1, P1), point(V2, P1), point(V2, P0)];
  const work = heatIn - heatOut;
  return { corners, heatIn, heatOut, work, efficiency: work / heatIn, limit: carnotEfficiency(corners[2].T, LIFTER.room) };
}

/** State of the gas a fraction f (0 to 1) along leg 0 to 3. */
export function liftingState(cycle: LiftingCycle, leg: number, f: number): GasPoint {
  const a = cycle.corners[leg];
  const b = cycle.corners[(leg + 1) % 4];
  const V = a.V + (b.V - a.V) * f;
  const P = a.P + (b.P - a.P) * f;
  return { V, P, T: (LIFTER.room * P * V) / (cycle.corners[0].P * cycle.corners[0].V) };
}

// ---- One Carnot cycle, three fillings ---------------------------------------

export type Filling = "helium" | "air" | "water";

/** Cylinder of one litre when full; the cold reservoir is at 100 °C. */
export const FILLING_CYLINDER = 1e-3;
export const FILLING_COLD = 373.15;
/** How many times a gas filling grows on the hot isotherm. */
const GAS_RATIO = 2;
const GAMMA: Record<"helium" | "air", number> = { helium: 5 / 3, air: AIR.gamma };

export interface FillingLoop {
  /** Closed outline, V in m³ and P in Pa, corners 1 to 4 at the indices in `corners`. */
  outline: { V: number; P: number }[];
  corners: { V: number; P: number }[];
  heatIn: number;
  heatOut: number;
  work: number;
  efficiency: number;
  /** Highest pressure, Pa. */
  top: number;
  /** Mass of water in the cylinder, kg; for a gas its amount, mol. */
  amount: number;
}

/**
 * A Carnot cycle between tHot and 100 °C that fills one litre at its largest.
 * The gases are ideal, double their volume on the hot leg and are at the
 * boiling pressure of water at corner 3. Water goes from boiling liquid to dry
 * steam on the hot leg, and stays a mixture of both on the other three.
 */
export function fillingLoop(filling: Filling, tHot: number, steps = 40): FillingLoop {
  const tCold = FILLING_COLD;
  carnotEfficiency(tHot, tCold);
  const pCold = saturation(tCold).P;
  const at = (i: number) => i / steps;
  if (filling === "water") {
    /** Specific volume of a mixture with specific entropy s at temperature T. */
    const mix = (T: number, s: number) => {
      const w = saturation(T);
      const x = (s - w.sLiquid) / (w.sVapour - w.sLiquid);
      return { v: w.vLiquid + x * (1 / saturatedVapourDensity(T) - w.vLiquid), P: w.P };
    };
    const hot = saturation(tHot);
    const T = (f: number) => tHot + (tCold - tHot) * f;
    const largest = mix(tCold, hot.sVapour).v;
    const mass = FILLING_CYLINDER / largest;
    const scaled = (q: { v: number; P: number }) => ({ V: q.v * mass, P: q.P });
    const down = Array.from({ length: steps + 1 }, (_, i) => scaled(mix(T(at(i)), hot.sVapour)));
    const up = Array.from({ length: steps + 1 }, (_, i) => scaled(mix(T(1 - at(i)), hot.sLiquid)));
    const ds = (hot.sVapour - hot.sLiquid) * mass;
    return {
      outline: [up[steps], ...down, ...up],
      corners: [up[steps], down[0], down[steps], up[0]],
      heatIn: tHot * ds,
      heatOut: tCold * ds,
      work: (tHot - tCold) * ds,
      efficiency: ((tHot - tCold) * ds) / (tHot * ds),
      top: hot.P,
      amount: mass,
    };
  }
  const gamma = GAMMA[filling];
  const nR = (pCold * FILLING_CYLINDER) / tCold;
  const V3 = FILLING_CYLINDER;
  const V2 = V3 * Math.pow(tCold / tHot, 1 / (gamma - 1));
  const V1 = V2 / GAS_RATIO;
  const V4 = V3 / GAS_RATIO;
  const isotherm = (T: number, a: number, b: number) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const V = a + (b - a) * at(i);
      return { V, P: (nR * T) / V };
    });
  const adiabat = (T: number, a: number, b: number) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const V = a + (b - a) * at(i);
      return { V, P: (nR * T * Math.pow(a / V, gamma - 1)) / V };
    });
  const legs = [isotherm(tHot, V1, V2), adiabat(tHot, V2, V3), isotherm(tCold, V3, V4), adiabat(tCold, V4, V1)];
  const log = Math.log(GAS_RATIO);
  const heatIn = nR * tHot * log;
  const heatOut = nR * tCold * log;
  return {
    outline: legs.flat(),
    corners: legs.map((leg) => leg[0]),
    heatIn,
    heatOut,
    work: heatIn - heatOut,
    efficiency: (heatIn - heatOut) / heatIn,
    top: legs[0][0].P,
    amount: nR / R_GAS,
  };
}

// ---- A chain of machines ------------------------------------------------------

/**
 * Typical efficiencies, rounded.
 * - coal, combined: as in ENGINE_COMPARISONS (carnot.ts).
 * - hydro: about 90 % (US Bureau of Reclamation, Hydroelectric Power).
 * - grid: about 5 % lost in the United States, 2018 to 2022 (EIA).
 * - motor: large premium motor, above 90 %.
 * - filament lamp: less than 5 % leaves as visible light.
 */
export const STATIONS = { coal: 0.4, combined: 0.62, hydro: 0.9 } as const;
export const GRID = 0.95;
export const DEVICES = { motor: 0.94, heater: 1, lamp: 0.05 } as const;
export type Station = keyof typeof STATIONS;
export type Device = keyof typeof DEVICES;

/** Energy left after each stage of a chain, starting with `input`; the last entry is the useful part. */
export function chainEnergies(input: number, stages: readonly number[]): number[] {
  const left = [input];
  for (const eta of stages) {
    if (!(eta >= 0 && eta <= 1)) throw new RangeError("each efficiency must be in [0, 1]");
    left.push(left[left.length - 1] * eta);
  }
  return left;
}

// ---- The Carnot limit as a curve ------------------------------------------------

/**
 * Efficiency at the largest power of an engine whose only loss is that heat
 * needs a temperature difference to cross into and out of it, with a flow
 * proportional to that difference (Chambadal and Novikov 1957, Curzon and
 * Ahlborn 1975): 1 − √(T_c/T_h).
 */
export function maxPowerEfficiency(tHot: number, tCold: number): number {
  carnotEfficiency(tHot, tCold);
  return 1 - Math.sqrt(tCold / tHot);
}

/** What the Carnot limit gains if the hot side is made hotter, or the cold side colder, by `step` kelvin. */
export function limitGains(tHot: number, tCold: number, step = 10): { hotter: number; colder: number } {
  const now = carnotEfficiency(tHot, tCold);
  return { hotter: carnotEfficiency(tHot + step, tCold) - now, colder: carnotEfficiency(tHot, tCold - step) - now };
}
