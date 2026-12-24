import { z } from "zod";
import { CLOCK_IDS, THEORY_IDS } from "./physics";

export const MODE_IDS = ["frames", "clock"] as const;
export type ModeId = (typeof MODE_IDS)[number];

/** Largest speed in a link: an LHC proton is 9.5 × 10⁻⁹ below c. */
export const CLOCK_BETA_MAX = 0.999999999;

export const LIMITS = {
  beta: [0, 0.8],
  separation: [0, 900],
  delay: [-600, 600],
  /** The slider; presets go beyond it, up to CLOCK_BETA_MAX. */
  clockBeta: [0, 0.99],
} as const;

const between = ([min, max]: readonly [number, number], start: number) => z.number().min(min).max(max).default(start);

/**
 * Both benches in one object, so a shared link opens the lab as it was left.
 * The defaults are Einstein's train: marks 480 m apart on the platform and,
 * at β = 0.6, 600 m apart on the train, as in the figures of the topic pages.
 */
export const relativityLabSchema = z.object({
  mode: z.enum(MODE_IDS).default("frames"),
  beta: between(LIMITS.beta, 0.6),
  separation: between(LIMITS.separation, 480),
  /** cΔt on the platform, in metres of light travel, so that light itself can join the strikes exactly. */
  delay: between(LIMITS.delay, 0),
  theory: z.enum(THEORY_IDS).default("einstein"),
  clockBeta: between([0, CLOCK_BETA_MAX], 0.6),
  rest: z.enum(CLOCK_IDS).default("a"),
  lying: z.boolean().default(true),
  contracted: z.boolean().default(true),
});

export type RelativityLabState = z.infer<typeof relativityLabSchema>;

/** The controls that change the run itself, by bench. */
export const SETUP_KEYS = {
  frames: ["beta", "separation", "delay", "theory"],
  clock: ["clockBeta", "rest", "lying", "contracted"],
} as const satisfies Record<ModeId, readonly (keyof RelativityLabState)[]>;

/** True when the two states describe the same run on the bench in use. */
export function sameRun(a: RelativityLabState, b: RelativityLabState): boolean {
  return a.mode === b.mode && SETUP_KEYS[a.mode].every((key) => a[key] === b[key]);
}
