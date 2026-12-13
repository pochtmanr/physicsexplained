import { z } from "zod";
import { SPACECRAFT_IDS } from "./spacecraft";

/** Simulated seconds per real second. 600 makes one low orbit take about nine seconds. */
export const MIN_RATE = 60;
export const MAX_RATE = 3600;
export const DEFAULT_RATE = 600;

export const spacecraftSchema = z.object({
  craft: z.enum(SPACECRAFT_IDS).default("iss"),
  rate: z.number().min(MIN_RATE).max(MAX_RATE).default(DEFAULT_RATE),
  /** True scale keeps orbits as close to the surface as they really are. */
  trueScale: z.boolean().default(false),
});

export type SpacecraftState = z.infer<typeof spacecraftSchema>;
