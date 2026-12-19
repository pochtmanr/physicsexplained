import { z } from "zod";
import { LAMP_IDS } from "./lines";
import { LAMBDA_MAX, LAMBDA_MIN, METAL_IDS, T_MAX, T_MIN, V_MAX, V_MIN } from "./physics";

export const MODE_IDS = ["blackbody", "photocell", "spectrometer"] as const;
export type ModeId = (typeof MODE_IDS)[number];

/** Default temperature: the Sun's effective temperature (IAU 2015 nominal value). */
export const DEFAULT_T = 5772;

/**
 * The whole bench in one object, so a shared link opens every mode as it was
 * left. Each mode reads only its own fields.
 */
export const quantumLightLabSchema = z.object({
  mode: z.enum(MODE_IDS).default("blackbody"),

  /** Black body: temperature, K. */
  temperature: z.number().min(T_MIN).max(T_MAX).default(DEFAULT_T),
  /** Black body: draw the classical Rayleigh–Jeans law over Planck's. */
  rayleighJeans: z.boolean().default(false),

  /** Photocell: wavelength of the light, nm (vacuum). */
  wavelength: z.number().min(LAMBDA_MIN).max(LAMBDA_MAX).default(405),
  /** Photocell: beam intensity, % of the bench's full power. */
  intensity: z.number().min(0).max(100).default(60),
  metal: z.enum(METAL_IDS).default("na"),
  /** Photocell: collector voltage relative to the cathode, V (negative retards). */
  voltage: z.number().min(V_MIN).max(V_MAX).default(0),

  /** Spectrometer: which lamp is in front of the slit. */
  lamp: z.enum(LAMP_IDS).default("h"),
  /** Spectrometer: index of the selected line in the lamp's list (Hα by default). */
  line: z.number().int().min(0).max(40).default(6),
  /** Spectrometer: show 200–1000 nm instead of the visible band only. */
  wide: z.boolean().default(false),
});

export type QuantumLightLabState = z.infer<typeof quantumLightLabSchema>;
