import { z } from "zod";
import { GAS_IDS, PARTITION_IDS, REVERSAL_IDS, START_IDS, WALL_IDS, type BoxSetup } from "./gas-box";
import { CYCLE_IDS, DIRECTION_IDS, WORKING_IDS, ratioLimit, type CycleSetup } from "./physics";

export const MODE_IDS = ["molecules", "cycle"] as const;
export type ModeId = (typeof MODE_IDS)[number];

export const PACE_IDS = ["slow", "normal", "fast"] as const;
export type PaceId = (typeof PACE_IDS)[number];
/** Picoseconds of the gas shown in one second. */
export const GAS_PACE: Readonly<Record<PaceId, number>> = { slow: 5, normal: 20, fast: 60 };
/** Seconds one round of a cycle takes on the screen. */
export const ROUND_TIME: Readonly<Record<PaceId, number>> = { slow: 24, normal: 12, fast: 6 };

export const GRAPH_IDS = ["temperature", "pressure", "share"] as const;
export type GraphId = (typeof GRAPH_IDS)[number];

export const LIMITS = {
  count: [10, 120],
  temperature: [100, 900],
  volume: [0.3, 1],
  pistonSpeed: [20, 2000],
  tHot: [250, 2500],
  tCold: [100, 1000],
  ratio: [1.1, 20],
  amount: [0.001, 1],
} as const;

/** The hot end stays at least this much above the cold one, K. */
export const GAP = 20;

const between = ([min, max]: readonly [number, number], start: number) => z.number().min(min).max(max).default(start);

/**
 * Both benches in one object, so a shared link opens the lab as it was left.
 * The defaults are the free expansion and the Carnot engine of presets.ts.
 */
export const gasLabSchema = z.object({
  mode: z.enum(MODE_IDS).default("molecules"),
  gas: z.enum(GAS_IDS).default("argon"),
  count: z.number().int().min(LIMITS.count[0]).max(LIMITS.count[1]).default(80),
  temperature: between(LIMITS.temperature, 300),
  start: z.enum(START_IDS).default("half"),
  partition: z.enum(PARTITION_IDS).default("out"),
  reversal: z.enum(REVERSAL_IDS).default("never"),
  walls: z.enum(WALL_IDS).default("insulated"),
  volume: between(LIMITS.volume, 1),
  pistonSpeed: between(LIMITS.pistonSpeed, 50),
  graph: z.enum(GRAPH_IDS).default("share"),
  cycle: z.enum(CYCLE_IDS).default("carnot"),
  direction: z.enum(DIRECTION_IDS).default("engine"),
  working: z.enum(WORKING_IDS).default("monatomic"),
  tHot: between(LIMITS.tHot, 600),
  tCold: between(LIMITS.tCold, 300),
  ratio: between(LIMITS.ratio, 2),
  amount: between(LIMITS.amount, 0.289),
  pace: z.enum(PACE_IDS).default("normal"),
});

export type GasLabState = z.infer<typeof gasLabSchema>;

/** The controls that shape what happens, by bench. */
export const SETUP_KEYS = {
  molecules: ["gas", "count", "temperature", "start", "partition", "reversal", "walls", "volume", "pistonSpeed"],
  cycle: ["cycle", "direction", "working", "tHot", "tCold", "ratio", "amount"],
} as const satisfies {
  molecules: readonly (keyof BoxSetup)[];
  cycle: readonly (keyof CycleSetup)[];
};

/** Largest ratio the slider offers: the loop must keep a little room between its adiabats. */
export function ratioMax(state: Pick<GasLabState, "cycle" | "working" | "tHot" | "tCold">): number {
  const limit = Math.floor(ratioLimit(state) * 0.97 * 100) / 100;
  return Math.max(LIMITS.ratio[0], Math.min(LIMITS.ratio[1], limit));
}

/** Lowest hot end that leaves room for the smallest ratio of the loop. */
function hotMin(state: GasLabState): number {
  const r = LIMITS.ratio[0];
  const room = r / 0.97 + 0.01;
  const factor = state.cycle === "rectangle" || state.cycle === "otto" || state.cycle === "brayton" ? room : 1;
  return Math.max(LIMITS.tHot[0], state.tCold + GAP, Math.ceil(state.tCold * factor));
}

/** A state the lab can be in. */
export function normaliseState(state: GasLabState): GasLabState {
  const next = { ...state };
  // Two gases in two parts need two gases, and a standing partition needs the full box.
  if (next.start === "apart" && next.gas !== "mixed") next.start = "all";
  if (next.partition !== "out") next.volume = 1;
  next.tHot = Math.max(next.tHot, hotMin(next));
  next.ratio = Math.min(next.ratio, ratioMax(next));
  return next;
}

/** True when both states describe the same run or loop on the bench in use. */
export function sameSetup(a: GasLabState, b: GasLabState): boolean {
  return a.mode === b.mode && SETUP_KEYS[a.mode].every((key) => a[key] === b[key]);
}

/**
 * True when a run of the box can go on through the change: the piston, the
 * partition and the walls act at once, and so does the temperature of a bath.
 * Anything else is another gas, which starts from the beginning.
 */
export function goesOn(a: GasLabState, b: GasLabState): boolean {
  const fresh = ["gas", "count", "start", "reversal"] as const;
  return fresh.every((key) => a[key] === b[key]) && (a.temperature === b.temperature || b.walls === "bath");
}
