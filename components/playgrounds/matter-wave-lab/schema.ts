import { z } from "zod";
import { FOIL_IDS, PARTICLE_IDS, RATE_MAX, RATE_MIN, TARGET_IDS } from "./physics";

/**
 * The whole bench in one object, so a shared link opens it as it was left.
 * These limits enclose every particle's; `normaliseState` then holds a state
 * to the range of its own particle and target. The defaults are Jönsson's
 * two slits.
 */
export const matterWaveLabSchema = z.object({
  particle: z.enum(PARTICLE_IDS).default("electron"),
  target: z.enum(TARGET_IDS).default("two"),
  /** Accelerating voltage for electrons (V), speed for the others (m/s). */
  drive: z.number().min(50).max(200_000).default(50_000),
  /** Width of each slit, nm. */
  a: z.number().min(25).max(60_000).default(500),
  /** Distance between slit centres, nm. */
  d: z.number().min(100).max(300_000).default(2000),
  /** Target to screen, m. */
  distance: z.number().min(0.1).max(5).default(0.35),
  metal: z.enum(FOIL_IDS).default("gold"),
  /** Two slits: how well a record tells the paths apart, 0 (not at all) to 1 (certainly). */
  which: z.number().min(0).max(1).default(0),
  /** Hits a second. */
  rate: z.number().min(RATE_MIN).max(RATE_MAX).default(60),
  /** Draw what λ = h/p predicts over the hits. */
  curve: z.boolean().default(true),
});

export type MatterWaveLabState = z.infer<typeof matterWaveLabSchema>;
