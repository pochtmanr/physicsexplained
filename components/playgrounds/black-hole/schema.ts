import { z } from "zod";
import { PRESET_IDS } from "./presets";

/** Scene time, in r_s/c per real second. At 6 the innermost orbit takes about 8 s. */
export const MIN_RATE = 0.5;
export const MAX_RATE = 64;
export const DEFAULT_RATE = 6;

export const blackHoleSchema = z.object({
  preset: z.enum(PRESET_IDS).default("sgr-a"),
  rate: z.number().min(MIN_RATE).max(MAX_RATE).default(DEFAULT_RATE),
  /** Bend light (general relativity) or let it run straight. */
  lensing: z.boolean().default(true),
  /** Brighten gas coming towards us, dim gas moving away. */
  doppler: z.boolean().default(true),
  /** Dim and redden light climbing out from near the hole. */
  redshift: z.boolean().default(true),
  /** Mark the horizon, photon sphere and innermost stable orbit. */
  guides: z.boolean().default(false),
  /** Lines of latitude and longitude on the sky, to show the bending. */
  skyGrid: z.boolean().default(true),
});

export type BlackHoleState = z.infer<typeof blackHoleSchema>;
