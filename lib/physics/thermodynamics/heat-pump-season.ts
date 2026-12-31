/**
 * FIG.28a and 28c — ideal and real coefficients of performance, and a heating
 * season with a heat pump. React-free.
 *
 * Real heat pumps: quadratic fits to manufacturers' test data (Ruhnau, Hirth and
 * Praktiknjo, Scientific Data 6, 189, 2019, eq. 4), as functions of the water
 * temperature minus the source temperature. Ground: the brine is taken 5 K
 * colder than the soil, as in that paper.
 *
 * Season: hours per year at each outdoor temperature in the "average climate"
 * of Regulation (EU) 811/2013, Annex VII, Table 12, with a heat demand
 * proportional to 16 °C minus the outdoor temperature (same regulation).
 */
import { fridgeCOPCarnot, heatPumpCOPCarnot, pumpCOPFromFridgeCOP } from "./refrigeration";

const ZERO_C = 273.15;

export type HeatSource = "air" | "ground";
/** Soil temperature used for the ground source, °C. */
export const SOIL_C = 10;
const BRINE_DROP = 5;

/** Outdoor temperatures of the season, °C, and the hours spent at each. */
export const SEASON_MIN_C = -10;
export const SEASON_MAX_C = 15;
const SEASON_HOURS = [
  1, 25, 23, 24, 27, 68, 91, 89, 165, 173, 240, 280, 320, 357, 356, 303, 330, 326, 348, 335, 315, 215, 169, 151, 105, 74,
] as const;
const NO_HEATING_C = 16;

/** Heat delivered per unit of electricity, from the test-data fits. */
export function testedCOP(source: HeatSource, waterC: number, outdoorC: number): number {
  if (source === "air") {
    const d = waterC - outdoorC;
    return 6.08 - 0.09 * d + 0.0005 * d * d;
  }
  const d = waterC - (SOIL_C - BRINE_DROP);
  return 10.29 - 0.21 * d + 0.0012 * d * d;
}

/** Carnot limit between the source (outdoor air or soil) and the heating water. */
export function sourceLimit(source: HeatSource, waterC: number, outdoorC: number): number {
  return heatPumpCOPCarnot(waterC + ZERO_C, (source === "air" ? outdoorC : SOIL_C) + ZERO_C);
}

export interface SeasonBin {
  outdoorC: number;
  hours: number;
  /** Share of the season's heat delivered at this temperature. */
  share: number;
}

export const SEASON: readonly SeasonBin[] = (() => {
  const demand = SEASON_HOURS.map((h, i) => h * (NO_HEATING_C - (SEASON_MIN_C + i)));
  const total = demand.reduce((a, b) => a + b, 0);
  return SEASON_HOURS.map((hours, i) => ({ outdoorC: SEASON_MIN_C + i, hours, share: demand[i] / total }));
})();

/** Heat of the whole season divided by the electricity of the whole season. */
export function seasonalCOP(source: HeatSource, waterC: number): number {
  return 1 / SEASON.reduce((sum, b) => sum + b.share / testedCOP(source, waterC, b.outdoorC), 0);
}

export interface MachineCOPs {
  limitFridge: number;
  limitPump: number;
  fridge: number;
  pump: number;
}

/**
 * Both ratings of one machine that reaches `share` (0 to 1) of the refrigerator
 * limit. The pump rating is always one more: the work also arrives as heat.
 */
export function machineCOPs(tHot: number, tCold: number, share: number): MachineCOPs {
  if (!(share > 0 && share <= 1)) throw new RangeError("share must be in (0, 1]");
  const limitFridge = fridgeCOPCarnot(tHot, tCold);
  const fridge = share * limitFridge;
  return { limitFridge, limitPump: heatPumpCOPCarnot(tHot, tCold), fridge, pump: pumpCOPFromFridgeCOP(fridge) };
}

export interface TsState {
  /** 0 expansion, 1 cold leg, 2 compression, 3 hot leg. */
  leg: number;
  /** Entropy as a share (0 to 1) of the widest value, and temperature in K. */
  s: number;
  T: number;
}

/** The reversed Carnot cycle on a T–S graph, `f` from 0 to 1 round the loop from the warm, low-entropy corner. */
export function reversedCarnotAt(f: number, tHot: number, tCold: number): TsState {
  const x = Math.min(1, Math.max(0, f)) * 4;
  const leg = Math.min(3, Math.floor(x));
  const g = x - leg;
  if (leg === 0) return { leg, s: 0, T: tHot + (tCold - tHot) * g };
  if (leg === 1) return { leg, s: g, T: tCold };
  if (leg === 2) return { leg, s: 1, T: tCold + (tHot - tCold) * g };
  return { leg, s: 1 - g, T: tHot };
}
