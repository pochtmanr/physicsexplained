import { z } from "zod";
import { SPACECRAFT_IDS } from "./spacecraft";

/** Simulated seconds per real second. 600 makes one low orbit take about nine seconds. */
export const MIN_RATE = 60;
export const MAX_RATE = 3600;
export const DEFAULT_RATE = 600;

const craftId = z.enum(SPACECRAFT_IDS);

export const spacecraftSchema = z.object({
  craft: craftId.default("iss"),
  /** Which orbits are drawn on the globe. Focused craft is always kept visible in the UI. */
  visible: z.array(craftId).min(1).default([...SPACECRAFT_IDS]),
  rate: z.number().min(MIN_RATE).max(MAX_RATE).default(DEFAULT_RATE),
  /** True scale keeps orbits as close to the surface as they really are. */
  trueScale: z.boolean().default(false),
});

export type SpacecraftState = z.infer<typeof spacecraftSchema>;
