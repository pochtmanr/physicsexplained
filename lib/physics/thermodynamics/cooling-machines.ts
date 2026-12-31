/**
 * Dictionary figures of refrigerator, heat-pump, coefficient-of-performance and
 * reverse-carnot-cycle. React-free. °C where the name says C, otherwise SI.
 */
import { amountForHeat, carnotStateAt } from "./carnot-theorem";
import type { CarnotParams, CarnotState } from "./carnot";
import { machineCOPs } from "./heat-pump-season";
import { compressionCycle } from "./refrigerants";

const ZERO_C = 273.15;

// ---- A freezer with a thermostat (refrigerator) ----

/** Electric power of the running compressor, W. */
export const COMPRESSOR_W = 45;
/** Heat capacity of the food and the inner walls, J/K: about 14 kg of frozen food. */
export const CONTENTS_J_PER_K = 30_000;
/** The compressor starts this far above the chosen temperature and stops as far below it, K. */
export const HALF_BAND = 2;
/** The fluid boils this much colder than the box and condenses this much warmer than the kitchen, K. */
export const BOX_GAP = 7;
export const KITCHEN_GAP = 15;

const limitBetween = (coldC: number, warmC: number) => (coldC + ZERO_C) / (warmC - coldC);
/** What the isobutane machine of FIG.28b reaches of the limit between its own coils: about one half. */
const COIL_SHARE = compressionCycle("isobutane", -25, 40).cop / limitBetween(-25, 40);

/** Heat taken from the box per joule of electricity. */
export function freezerCOP(boxC: number, kitchenC: number): number {
  return COIL_SHARE * limitBetween(boxC - BOX_GAP, kitchenC + KITCHEN_GAP);
}

export interface FreezerSetting {
  boxC: number;
  kitchenC: number;
  /** Heat leaking in per kelvin of difference, W/K. */
  leak: number;
}

export interface FreezerCycle {
  /** Heat leaking in at the chosen temperature, W. */
  heatIn: number;
  cop: number;
  /** Share of the time the compressor runs, 0 to 1. */
  running: number;
  /** Electricity, kWh per day. */
  dailyKWh: number;
  /** Temperature the box would settle at if the compressor never stopped, °C. */
  lowestC: number;
  /** False if the compressor cannot hold the chosen temperature. */
  holds: boolean;
}

export function freezerCycle({ boxC, kitchenC, leak }: FreezerSetting): FreezerCycle {
  if (!(kitchenC > boxC + HALF_BAND) || !(leak > 0)) throw new RangeError("the kitchen must be warmer than the box");
  const heatIn = leak * (kitchenC - boxC);
  const cop = freezerCOP(boxC, kitchenC);
  const lowestC = kitchenC - (COMPRESSOR_W * cop) / leak;
  const holds = lowestC < boxC - HALF_BAND;
  const running = holds ? heatIn / (COMPRESSOR_W * cop) : 1;
  return { heatIn, cop, running, dailyKWh: (running * COMPRESSOR_W * 24) / 1000, lowestC, holds };
}

export interface FreezerPhase {
  on: boolean;
  /** Start and end, hours. */
  from: number;
  to: number;
  /** Temperature of the box `h` hours after the start of the graph, °C. */
  at: (h: number) => number;
}

/** The compressor's on and off phases over `hours`, starting as it switches on. */
export function freezerPhases(s: FreezerSetting, hours: number): FreezerPhase[] {
  const { lowestC, holds } = freezerCycle(s);
  const tau = CONTENTS_J_PER_K / s.leak / 3600;
  const phases: FreezerPhase[] = [];
  let from = 0;
  let on = true;
  while (from < hours) {
    const start = s.boxC + (on ? HALF_BAND : -HALF_BAND);
    const target = on ? lowestC : s.kitchenC;
    const end = s.boxC + (on ? -HALF_BAND : HALF_BAND);
    const length = on && !holds ? Infinity : tau * Math.log((start - target) / (end - target));
    const t0 = from;
    phases.push({ on, from, to: Math.min(hours, from + length), at: (h) => target + (start - target) * Math.exp(-(h - t0) / tau) });
    from += length;
    on = !on;
  }
  return phases;
}

// ---- CO2 per kilowatt-hour of warmth (heat-pump) ----

/** CO2 from burning natural gas: 53.06 kg per million BTU (40 CFR 98, Table C-1), in g/kWh of its higher heating value. */
export const GAS_G_PER_KWH = 53_060 / 293.071;
/** Greenhouse gases per kWh of electricity generated in 2025, g CO2e (Ember, Global Electricity Review 2026). */
export const GRIDS = { eu: 210, world: 458, india: 670 } as const;

export interface HeatingEmissions {
  /** g CO2 per kWh of heat. */
  pump: number;
  heater: number;
  boiler: number;
  /** Electricity of this intensity (g/kWh) makes heat pump and boiler equal. */
  breakEven: number;
}

export function heatingEmissions(gridG: number, rating: number, boilerEfficiency: number): HeatingEmissions {
  if (!(rating >= 1) || !(boilerEfficiency > 0 && boilerEfficiency <= 1)) throw new RangeError("rating or efficiency out of range");
  const boiler = GAS_G_PER_KWH / boilerEfficiency;
  return { pump: gridG / rating, heater: gridG, boiler, breakEven: boiler * rating };
}

// ---- Rating against temperature difference (coefficient-of-performance) ----

/** BTU per watt-hour, the unit of EER and SEER, for a rating of 1. */
export const BTU_PER_WH = 3.41214;

export type Purpose = "cold" | "warm";

/** Limit and real rating of a machine that lifts heat by `lift` kelvin up to `warmC`. */
export function ratingAtLift(purpose: Purpose, warmC: number, lift: number, share: number): { limit: number; real: number } {
  const hot = warmC + ZERO_C;
  const m = machineCOPs(hot, hot - lift, share);
  return purpose === "cold" ? { limit: m.limitFridge, real: m.fridge } : { limit: m.limitPump, real: m.pump };
}

// ---- One Carnot loop, both ways round (reverse-carnot-cycle) ----

export type Direction = "engine" | "fridge";
export const LOOP_GAMMA = 5 / 3;
export const LOOP_START_M3 = 0.008;
export const LOOP_RATIO = 2;
/** Exchanges 1000 J on the cold leg at 255 K. */
export const LOOP_MOLES = amountForHeat(1000, 255, LOOP_RATIO);

export const loopParams = (tHot: number, tCold: number): CarnotParams => ({
  nMoles: LOOP_MOLES,
  gamma: LOOP_GAMMA,
  tHot,
  tCold,
  vStart: LOOP_START_M3,
  expansionRatio: LOOP_RATIO,
});

/** What the gas is doing. */
export type LoopStep = "expandHeat" | "expandCool" | "compressHeat" | "compressWarm";
const STEPS: readonly LoopStep[] = ["expandHeat", "expandCool", "compressHeat", "compressWarm"];
const BACKWARDS: Readonly<Record<LoopStep, LoopStep>> = {
  expandHeat: "compressHeat",
  expandCool: "compressWarm",
  compressHeat: "expandHeat",
  compressWarm: "expandCool",
};

export interface LoopState extends CarnotState {
  /** Leg of the engine cycle the gas is on: 0 hot, 1 adiabat, 2 cold, 3 adiabat. */
  leg: number;
  step: LoopStep;
}

/** The gas after a share `f` (0 to 1) of one lap, from the corner of highest pressure. */
export function loopStateAt(params: CarnotParams, direction: Direction, f: number): LoopState {
  const x = Math.min(1, Math.max(0, f)) * 4;
  const i = Math.min(3, Math.floor(x));
  const g = x - i;
  const leg = direction === "engine" ? i : 3 - i;
  const step = direction === "engine" ? STEPS[leg] : BACKWARDS[STEPS[leg]];
  return { ...carnotStateAt(params, leg, direction === "engine" ? g : 1 - g), leg, step };
}
