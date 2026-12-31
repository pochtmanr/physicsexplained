import { z } from "zod";
import { PRESSURE_BY_IDS, P_ATM, RANGE, SUBSTANCE_IDS, type HeatingSetup } from "./heating";
import { SIZE_IDS, START_IDS, type MagnetSetup } from "./physics";

export const MODE_IDS = ["water", "magnet"] as const;
export type ModeId = (typeof MODE_IDS)[number];

export const PACE_IDS = ["slow", "normal", "fast"] as const;
export type PaceId = (typeof PACE_IDS)[number];
/** Seconds the whole heating takes on the screen. */
export const HEATING_TIME: Readonly<Record<PaceId, number>> = { slow: 60, normal: 30, fast: 12 };
/** Sweeps of the lattice shown in one second. */
export const SWEEP_PACE: Readonly<Record<PaceId, number>> = { slow: 5, normal: 60, fast: 300 };

export const LIMITS = {
  /** Pa */
  pressure: [20, 5e7],
  /** m: from the shore of the Dead Sea to just above Everest. */
  altitude: [-430, 9000],
  /** J/k_B */
  temperature: [0.5, 5],
  /** J */
  field: [-1, 1],
} as const;

const between = ([min, max]: readonly [number, number], start: number) => z.number().min(min).max(max).default(start);

/**
 * Both benches in one object, so a shared link opens the lab as it was left.
 * The defaults are water at sea level and the quench of presets.ts.
 */
export const phaseLabSchema = z.object({
  mode: z.enum(MODE_IDS).default("water"),
  substance: z.enum(SUBSTANCE_IDS).default("water"),
  by: z.enum(PRESSURE_BY_IDS).default("altitude"),
  pressure: between(LIMITS.pressure, P_ATM),
  altitude: between(LIMITS.altitude, 0),
  size: z.enum(SIZE_IDS).default("64"),
  start: z.enum(START_IDS).default("random"),
  temperature: between(LIMITS.temperature, 1.5),
  field: between(LIMITS.field, 0),
  pace: z.enum(PACE_IDS).default("normal"),
});

export type PhaseLabState = z.infer<typeof phaseLabSchema>;

/** The controls that shape what happens, by bench. */
export const SETUP_KEYS = {
  water: ["substance", "by", "pressure", "altitude"],
  magnet: ["size", "start", "temperature", "field"],
} as const satisfies {
  water: readonly (keyof HeatingSetup)[];
  magnet: readonly (keyof MagnetSetup)[];
};

/** A state the lab can be in: at too low a pressure the sample would be a gas from the start. */
export function normaliseState(state: PhaseLabState): PhaseLabState {
  const pressure = Math.max(state.pressure, RANGE[state.substance].minPa);
  return pressure === state.pressure ? state : { ...state, pressure };
}

/** True when a run of the lattice can go on through the change: temperature and field act at once. */
export function goesOn(a: PhaseLabState, b: PhaseLabState): boolean {
  return a.size === b.size && a.start === b.start;
}
