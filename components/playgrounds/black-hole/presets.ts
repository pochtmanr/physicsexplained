/**
 * Real black holes to start from. The scene is drawn in units of r_s, so a
 * preset changes the disk and the view; its mass turns r_s and r_s/c into
 * kilometres and seconds for the side panel.
 */

export const PRESET_IDS = ["sgr-a", "m87", "cyg-x1"] as const;
export type PresetId = (typeof PRESET_IDS)[number];

export interface BlackHolePreset {
  id: PresetId;
  /** Mass in solar masses. */
  massSolar: number;
  /** Distance from Earth, light-years. */
  distanceLy: number;
  /** Angle between our line of sight and the disk's axis, degrees (0 = face-on). */
  inclinationDeg: number;
  /** Outer edge of the drawn disk, r_s. */
  diskOuter: number;
  /** Year of the result the preset is known for. */
  year: number;
}

export const PRESETS: Record<PresetId, BlackHolePreset> = {
  // EHT 2022 image; mass and distance from the GRAVITY collaboration.
  "sgr-a": { id: "sgr-a", massSolar: 4.3e6, distanceLy: 26_700, inclinationDeg: 30, diskOuter: 13, year: 2022 },
  // EHT 2019 image; jet at about 17° to our line of sight.
  m87: { id: "m87", massSolar: 6.5e9, distanceLy: 53.5e6, inclinationDeg: 17, diskOuter: 15, year: 2019 },
  // Miller-Jones et al. 2021: 21.2 M☉, 2.22 kpc, orbit inclined 27.5°.
  "cyg-x1": { id: "cyg-x1", massSolar: 21.2, distanceLy: 7_240, inclinationDeg: 27.5, diskOuter: 11, year: 1964 },
};

/** r_s of one solar mass, km (2GM☉/c²). */
export const SOLAR_RS_KM = 2.95325;
const C_KM_S = 299_792.458;

export const schwarzschildRadiusKm = (preset: BlackHolePreset) => preset.massSolar * SOLAR_RS_KM;

/** Seconds that one r_s/c of scene time stands for. */
export const secondsPerUnit = (preset: BlackHolePreset) => schwarzschildRadiusKm(preset) / C_KM_S;

/** Period of the innermost stable orbit (r = 3 r_s), seen from far away, in seconds. */
export const iscoPeriodSeconds = (preset: BlackHolePreset) =>
  2 * Math.PI * Math.sqrt(27 / 0.5) * secondsPerUnit(preset);

/** One astronomical unit, km. */
export const AU_KM = 149_597_870.7;
