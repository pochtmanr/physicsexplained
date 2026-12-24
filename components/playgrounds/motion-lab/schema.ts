import { z } from "zod";
import { AIR_IDS, GRAVITY_IDS, SENSE_IDS, type LaunchSetup, type TurntableSetup } from "./physics";

export const MODE_IDS = ["launch", "turntable"] as const;
export type ModeId = (typeof MODE_IDS)[number];

/** Seconds of the run shown in one second. */
export const PACE_IDS = ["0.1", "0.5", "1", "4"] as const;
export type PaceId = (typeof PACE_IDS)[number];

export const LIMITS = {
  speed: [0, 100],
  angle: [-90, 90],
  height: [0, 1000],
  mass: [0.003, 200],
  diameter: [0.02, 1.2],
  dragCoefficient: [0.05, 1.5],
  disc: [1, 10],
  start: [0, 9.5],
  push: [0, 10],
  heading: [-180, 180],
  spin: [0, 4],
} as const;

const between = ([min, max]: readonly [number, number], start: number) => z.number().min(min).max(max).default(start);

/**
 * Both benches in one object, so a shared link opens the lab as it was left.
 * The defaults are the baseball and the merry-go-round of presets.ts.
 */
export const motionLabSchema = z.object({
  mode: z.enum(MODE_IDS).default("launch"),
  speed: between(LIMITS.speed, 46),
  angle: between(LIMITS.angle, 27),
  height: between(LIMITS.height, 1),
  mass: between(LIMITS.mass, 0.145),
  diameter: between(LIMITS.diameter, 0.074),
  dragCoefficient: between(LIMITS.dragCoefficient, 0.35),
  gravity: z.enum(GRAVITY_IDS).default("earth"),
  air: z.enum(AIR_IDS).default("sea"),
  /** Draw the same throw without air. */
  vacuum: z.boolean().default(true),
  disc: between(LIMITS.disc, 1.5),
  start: between(LIMITS.start, 0.9),
  push: between(LIMITS.push, 3),
  heading: between(LIMITS.heading, 180),
  spin: between(LIMITS.spin, 2.64),
  sense: z.enum(SENSE_IDS).default("ccw"),
  pace: z.enum(PACE_IDS).default("1"),
});

export type MotionLabState = z.infer<typeof motionLabSchema>;

/** The controls that change the motion itself, by bench. */
export const SETUP_KEYS = {
  launch: ["speed", "angle", "height", "mass", "diameter", "dragCoefficient", "gravity", "air"],
  turntable: ["disc", "start", "push", "heading", "spin", "sense"],
} as const satisfies {
  launch: readonly (keyof LaunchSetup)[];
  turntable: readonly (keyof TurntableSetup)[];
};

/** Largest starting distance on a disc of this radius: the puck begins inside the rim. */
export function startMax(disc: number): number {
  return Math.round(disc * 95) / 100;
}

/** A state the lab can be in: the puck starts on its disc. */
export function normaliseState(state: MotionLabState): MotionLabState {
  const start = Math.min(state.start, startMax(state.disc));
  return start === state.start ? state : { ...state, start };
}

/** True when the two states describe the same motion on the bench in use. */
export function sameMotion(a: MotionLabState, b: MotionLabState): boolean {
  return a.mode === b.mode && SETUP_KEYS[a.mode].every((key) => a[key] === b[key]);
}
