/**
 * Starting points for each mode. A preset only sets controls; the panel marks
 * a preset as current while the controls still match it.
 */
import type { LampId } from "./lines";
import { LAMPS } from "./lines";
import type { MetalId } from "./physics";
import type { ModeId, QuantumLightLabState } from "./schema";

export const BLACKBODY_PRESET_IDS = ["human", "candle", "tungsten", "sun", "sirius"] as const;
export type BlackbodyPresetId = (typeof BLACKBODY_PRESET_IDS)[number];

/**
 * Temperatures, K.
 * - human: skin and clothing radiate at about 305–310 K; 310 K is body core.
 * - candle: the luminous soot of a candle flame, about 1900 K (it is not a
 *   perfect black body; the colour is close).
 * - tungsten: CIE standard illuminant A, a tungsten lamp at 2856 K (ISO/CIE 11664-2).
 * - sun: the Sun's effective temperature, 5772 K (IAU 2015 Resolution B3).
 * - sirius: Sirius A, about 9940 K (Adelman, Proc. IAU Symp. 224 (2004)).
 */
export const BLACKBODY_PRESETS: Record<BlackbodyPresetId, { T: number }> = {
  human: { T: 310 },
  candle: { T: 1900 },
  tungsten: { T: 2856 },
  sun: { T: 5772 },
  sirius: { T: 9940 },
};

export const PHOTOCELL_PRESET_IDS = ["redSodium", "violetSodium", "hallwachs", "millikan"] as const;
export type PhotocellPresetId = (typeof PHOTOCELL_PRESET_IDS)[number];

export interface PhotocellPreset {
  wavelength: number;
  metal: MetalId;
  intensity: number;
  voltage: number;
}

/**
 * - redSodium: 650 nm (1.91 eV) on sodium (2.75 eV): no electrons at any brightness.
 * - violetSodium: 405 nm (3.06 eV) on sodium: slow electrons, V_s ≈ 0.31 V.
 * - hallwachs: the mercury 253.65 nm line on zinc, the ultraviolet that
 *   discharged Hallwachs's zinc plate (1888): V_s ≈ 1.26 V.
 * - millikan: the mercury 365.0 nm line on sodium, retarded close to its
 *   stopping voltage (≈ 0.65 V), the kind of point Millikan measured (1916).
 */
export const PHOTOCELL_PRESETS: Record<PhotocellPresetId, PhotocellPreset> = {
  redSodium: { wavelength: 650, metal: "na", intensity: 100, voltage: 0 },
  violetSodium: { wavelength: 405, metal: "na", intensity: 60, voltage: 0 },
  hallwachs: { wavelength: 254, metal: "zn", intensity: 60, voltage: 0 },
  millikan: { wavelength: 365, metal: "na", intensity: 80, voltage: -0.6 },
};

export const SPECTRUM_PRESET_IDS = ["balmer", "sodiumD", "mercury", "heliumD3"] as const;
export type SpectrumPresetId = (typeof SPECTRUM_PRESET_IDS)[number];

export interface SpectrumPreset {
  lamp: LampId;
  /** Wavelength of the line to select, nm (looked up in the lamp's table). */
  lineNm: number;
  wide: boolean;
}

export const SPECTRUM_PRESETS: Record<SpectrumPresetId, SpectrumPreset> = {
  balmer: { lamp: "h", lineNm: 656.279, wide: false },
  sodiumD: { lamp: "na", lineNm: 588.995095, wide: false },
  mercury: { lamp: "hg", lineNm: 253.6521, wide: true },
  heliumD3: { lamp: "he", lineNm: 587.5621, wide: false },
};

/** Index of the line nearest `nm` in a lamp's table. */
export function lineIndexNear(lamp: LampId, nm: number): number {
  const lines = LAMPS[lamp].lines;
  let best = 0;
  for (let i = 1; i < lines.length; i++) {
    if (Math.abs(lines[i].nm - nm) < Math.abs(lines[best].nm - nm)) best = i;
  }
  return best;
}

export type PresetId = BlackbodyPresetId | PhotocellPresetId | SpectrumPresetId;

export const PRESET_IDS_BY_MODE: Record<ModeId, readonly PresetId[]> = {
  blackbody: BLACKBODY_PRESET_IDS,
  photocell: PHOTOCELL_PRESET_IDS,
  spectrometer: SPECTRUM_PRESET_IDS,
};

/** The controls a preset sets. */
export function presetPatch(mode: ModeId, id: PresetId): Partial<QuantumLightLabState> {
  if (mode === "blackbody") {
    return { temperature: BLACKBODY_PRESETS[id as BlackbodyPresetId].T };
  }
  if (mode === "photocell") {
    return { ...PHOTOCELL_PRESETS[id as PhotocellPresetId] };
  }
  const p = SPECTRUM_PRESETS[id as SpectrumPresetId];
  return { lamp: p.lamp, wide: p.wide, line: lineIndexNear(p.lamp, p.lineNm) };
}

/** The preset the controls of the current mode still match, if any. */
export function activePreset(state: QuantumLightLabState): PresetId | null {
  for (const id of PRESET_IDS_BY_MODE[state.mode]) {
    const patch = presetPatch(state.mode, id);
    const matches = Object.entries(patch).every(
      ([key, value]) => state[key as keyof QuantumLightLabState] === value,
    );
    if (matches) return id;
  }
  return null;
}
