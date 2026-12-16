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

/* ------------------------------------------------------------------ scale */

/** Mean radius of Earth, km. */
export const EARTH_RADIUS_KM = 6_371;
/** Radius of the Sun, km. */
export const SUN_RADIUS_KM = 695_700;
/** A large city, edge to edge, km. */
export const CITY_DIAMETER_KM = 15;
/** Semi-major axis of Neptune's orbit, AU. */
export const NEPTUNE_ORBIT_AU = 30.07;

/** Familiar things to hold a horizon against, smallest first. */
export const SCALE_REF_IDS = ["city", "earth", "sun", "earthOrbit", "neptuneOrbit"] as const;
export type ScaleRefId = (typeof SCALE_REF_IDS)[number];

export interface ScaleRef {
  id: ScaleRefId;
  /** Diameter, km. */
  diameterKm: number;
  /** An orbit is drawn as a ring, a body as a disc. */
  kind: "body" | "orbit";
}

export const SCALE_REFS: Record<ScaleRefId, ScaleRef> = {
  city: { id: "city", diameterKm: CITY_DIAMETER_KM, kind: "body" },
  earth: { id: "earth", diameterKm: 2 * EARTH_RADIUS_KM, kind: "body" },
  sun: { id: "sun", diameterKm: 2 * SUN_RADIUS_KM, kind: "body" },
  earthOrbit: { id: "earthOrbit", diameterKm: 2 * AU_KM, kind: "orbit" },
  neptuneOrbit: { id: "neptuneOrbit", diameterKm: 2 * NEPTUNE_ORBIT_AU * AU_KM, kind: "orbit" },
};

export interface ScaleComparison {
  ref: ScaleRef;
  /** Horizon diameter, km. */
  horizonKm: number;
  /** Horizon diameter over the reference's diameter. */
  ratio: number;
}

export const horizonDiameterKm = (preset: BlackHolePreset) => 2 * schwarzschildRadiusKm(preset);

/**
 * The reference to draw beside a horizon `horizonKm` across: the largest one
 * that still fits inside it, so the readout reads "≈ N × the Sun" with N ≥ 1.
 * A horizon smaller than every reference is compared with the smallest.
 */
export function compareHorizon(horizonKm: number): ScaleComparison {
  let ref = SCALE_REFS[SCALE_REF_IDS[0]];
  for (const id of SCALE_REF_IDS) {
    if (SCALE_REFS[id].diameterKm <= horizonKm) ref = SCALE_REFS[id];
  }
  return { ref, horizonKm, ratio: horizonKm / ref.diameterKm };
}

export interface ScaleCircle {
  cx: number;
  cy: number;
  r: number;
}

export interface ScaleLayout {
  width: number;
  height: number;
  baseline: number;
  /** Diameter of the larger circle, px. */
  size: number;
  horizon: ScaleCircle;
  ref: ScaleCircle;
}

const SCALE_WIDTH = 240;
const SCALE_HEIGHT = 112;
const SCALE_PAD = 8;
const SCALE_GAP = 24;

/**
 * Both circles to one scale, standing on a baseline, the horizon first and
 * the reference after it; the larger one fills the drawing's height.
 * `ratio` is the horizon's diameter over the reference's.
 */
export function scaleLayout(ratio: number): ScaleLayout {
  const baseline = SCALE_HEIGHT - SCALE_PAD;
  const size = Math.min(baseline - SCALE_PAD, (SCALE_WIDTH - 2 * SCALE_PAD - SCALE_GAP) / 2);
  const horizonD = ratio >= 1 ? size : size * ratio;
  const refD = ratio >= 1 ? size / ratio : size;
  const start = (SCALE_WIDTH - (horizonD + SCALE_GAP + refD)) / 2;
  return {
    width: SCALE_WIDTH,
    height: SCALE_HEIGHT,
    baseline,
    size,
    horizon: { cx: start + horizonD / 2, cy: baseline - horizonD / 2, r: horizonD / 2 },
    ref: { cx: start + horizonD + SCALE_GAP + refD / 2, cy: baseline - refD / 2, r: refD / 2 },
  };
}
