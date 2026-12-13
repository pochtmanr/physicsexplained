/**
 * Landmark Earth-orbiting craft with the orbits they actually flew, and the
 * Kepler maths to place them on those orbits. Pure functions, no rendering.
 *
 * Perigee, apogee and inclination are historical values. The orientation of
 * each orbit in space (ascending node, argument of perigee) is illustrative:
 * it drifts from day to day, so no single value is "the" answer.
 */

import type { Theme } from "@/lib/theme";

/** Earth's gravitational parameter GM, km³/s². */
export const EARTH_MU = 398600.4418;
/** Earth's mean radius, km. */
export const EARTH_RADIUS_KM = 6371;
/** One rotation of Earth relative to the stars (a sidereal day), seconds. */
export const SIDEREAL_DAY_S = 86164.1;

/** Chronological order for the picker. */
export const SPACECRAFT_IDS = [
  "sputnik-1",
  "explorer-1",
  "tiros-1",
  "vostok-1",
  "telstar-1",
  "hubble",
  "iss",
  "envisat",
] as const;
export type SpacecraftId = (typeof SPACECRAFT_IDS)[number];

export type CraftFlag =
  | "ussr"
  | "usa"
  | "eu"
  | { stack: Array<"usa" | "russia" | "japan" | "eu"> };

export interface Spacecraft {
  id: SpacecraftId;
  /** Year it reached orbit. */
  year: number;
  /** Lowest altitude above Earth's surface, km. */
  perigeeKm: number;
  /** Highest altitude above Earth's surface, km. */
  apogeeKm: number;
  /** Tilt of the orbit against the equator, degrees. */
  inclinationDeg: number;
  /** Longitude of the ascending node, degrees (illustrative). */
  nodeDeg: number;
  /** Argument of perigee, degrees (illustrative). */
  perigeeArgDeg: number;
  /** Where on the orbit it starts, as a fraction of one period. */
  phase: number;
  /** Marker and orbit colour on dark. */
  color: string;
  /** The same hue, dark enough to read on the light theme. */
  colorLight: string;
  /** Photo under `public/`; the UI falls back to a glyph if it fails to load. */
  imageSrc: string;
  /** CSS object-position, for photos that do not crop well about their centre. */
  imagePosition?: string;
  /** Operator / nation flag shown in the picker. */
  flag: CraftFlag;
  /** Existing dictionary slugs to surface in the info panel. */
  relatedTerms: readonly string[];
  /** Existing physicist slugs to surface in the info panel. */
  relatedPhysicists: readonly string[];
}

export const SPACECRAFT: Record<SpacecraftId, Spacecraft> = {
  "sputnik-1": {
    id: "sputnik-1",
    year: 1957,
    perigeeKm: 215,
    apogeeKm: 939,
    inclinationDeg: 65.1,
    nodeDeg: 20,
    perigeeArgDeg: 58,
    phase: 0.1,
    color: "#F5C451",
    colorLight: "#96690A",
    imageSrc: "/play/spacecraft/sputnik-1.webp",
    flag: "ussr",
    relatedTerms: ["ellipse", "eccentricity", "semi-major-axis"],
    relatedPhysicists: ["johannes-kepler", "konstantin-tsiolkovsky"],
  },
  "explorer-1": {
    id: "explorer-1",
    year: 1958,
    perigeeKm: 358,
    apogeeKm: 2550,
    inclinationDeg: 33.24,
    nodeDeg: 80,
    perigeeArgDeg: 121,
    phase: 0.22,
    color: "#82AAFF",
    colorLight: "#3A5FC2",
    imageSrc: "/play/spacecraft/explorer-1.webp",
    flag: "usa",
    relatedTerms: ["ellipse", "eccentricity", "semi-major-axis"],
    relatedPhysicists: ["johannes-kepler", "isaac-newton"],
  },
  "tiros-1": {
    id: "tiros-1",
    year: 1960,
    perigeeKm: 693,
    apogeeKm: 750,
    inclinationDeg: 48.4,
    nodeDeg: 200,
    perigeeArgDeg: 40,
    phase: 0.55,
    color: "#FFAB70",
    colorLight: "#B4541A",
    imageSrc: "/play/spacecraft/tiros-1.webp",
    imagePosition: "50% 36%",
    flag: "usa",
    relatedTerms: ["ellipse", "semi-major-axis"],
    relatedPhysicists: ["johannes-kepler"],
  },
  "vostok-1": {
    id: "vostok-1",
    year: 1961,
    perigeeKm: 169,
    apogeeKm: 327,
    inclinationDeg: 64.95,
    nodeDeg: 150,
    perigeeArgDeg: 82,
    phase: 0.45,
    color: "#FF6ADE",
    colorLight: "#B3288C",
    imageSrc: "/play/spacecraft/vostok-1.webp",
    flag: "ussr",
    relatedTerms: ["ellipse", "semi-major-axis", "escape-velocity"],
    relatedPhysicists: ["johannes-kepler", "konstantin-tsiolkovsky"],
  },
  "telstar-1": {
    id: "telstar-1",
    year: 1962,
    perigeeKm: 952,
    apogeeKm: 5933,
    inclinationDeg: 44.8,
    nodeDeg: 40,
    perigeeArgDeg: 15,
    phase: 0.18,
    color: "#E2A6FF",
    colorLight: "#8444B0",
    imageSrc: "/play/spacecraft/telstar-1.webp",
    imagePosition: "50% 60%",
    flag: "usa",
    relatedTerms: ["ellipse", "eccentricity", "semi-major-axis"],
    relatedPhysicists: ["johannes-kepler", "isaac-newton"],
  },
  hubble: {
    id: "hubble",
    year: 1990,
    perigeeKm: 535,
    apogeeKm: 540,
    inclinationDeg: 28.47,
    nodeDeg: 250,
    perigeeArgDeg: 0,
    phase: 0.7,
    color: "#5BFFAE",
    colorLight: "#0E7C4E",
    imageSrc: "/play/spacecraft/hubble.webp",
    flag: "usa",
    relatedTerms: ["ellipse", "semi-major-axis"],
    relatedPhysicists: ["edwin-hubble", "isaac-newton"],
  },
  iss: {
    id: "iss",
    year: 1998,
    perigeeKm: 413,
    apogeeKm: 422,
    inclinationDeg: 51.64,
    nodeDeg: 310,
    perigeeArgDeg: 0,
    phase: 0.25,
    color: "#6FB8C6",
    colorLight: "#2B6E7D",
    imageSrc: "/play/spacecraft/iss.webp",
    flag: { stack: ["usa", "russia", "japan", "eu"] },
    relatedTerms: ["ellipse", "semi-major-axis", "rocket-equation"],
    relatedPhysicists: ["johannes-kepler", "konstantin-tsiolkovsky"],
  },
  envisat: {
    id: "envisat",
    year: 2002,
    perigeeKm: 780,
    apogeeKm: 820,
    inclinationDeg: 98.55,
    nodeDeg: 100,
    perigeeArgDeg: 90,
    phase: 0.35,
    color: "#FFD166",
    colorLight: "#66751A",
    imageSrc: "/play/spacecraft/envisat.webp",
    imagePosition: "50% 30%",
    flag: "eu",
    relatedTerms: ["ellipse", "semi-major-axis"],
    relatedPhysicists: ["johannes-kepler", "isaac-newton"],
  },
};

/** The craft's marker colour for the current site theme. */
export function craftColor(craft: Spacecraft, theme: Theme): string {
  return theme === "light" ? craft.colorLight : craft.color;
}

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Mean altitude above the surface, km. */
export function meanAltitudeKm(craft: Spacecraft): number {
  return (craft.perigeeKm + craft.apogeeKm) / 2;
}

/** Half the long axis of the orbit, km (measured from Earth's centre). */
export function semiMajorAxisKm(craft: Spacecraft): number {
  return EARTH_RADIUS_KM + meanAltitudeKm(craft);
}

/** How stretched the orbit is: 0 is a circle. */
export function eccentricity(craft: Spacecraft): number {
  return (craft.apogeeKm - craft.perigeeKm) / (2 * semiMajorAxisKm(craft));
}

/** Time for one orbit, seconds: Kepler's third law, T = 2π·√(a³/GM). */
export function periodSeconds(craft: Spacecraft): number {
  const a = semiMajorAxisKm(craft);
  return 2 * Math.PI * Math.sqrt((a * a * a) / EARTH_MU);
}

/** Solves Kepler's equation M = E − e·sin E for E by Newton's method. */
export function eccentricAnomaly(meanAnomaly: number, e: number): number {
  let E = meanAnomaly;
  for (let i = 0; i < 8; i++) {
    E -= (E - e * Math.sin(E) - meanAnomaly) / (1 - e * Math.cos(E));
  }
  return E;
}

export interface OrbitState {
  /** Unit vector from Earth's centre to the craft; y is Earth's axis, the equator is the xz plane. */
  direction: [number, number, number];
  /** Distance from Earth's centre, km. */
  radiusKm: number;
  /** Height above the surface, km. */
  altitudeKm: number;
  /** Speed, km/s, from the vis-viva equation v² = GM·(2/r − 1/a). */
  speedKmS: number;
  /** True anomaly in the orbital plane, radians (0 at perigee). */
  trueAnomalyRad: number;
}

/** Where the craft is after `seconds` of flight. */
export function orbitState(craft: Spacecraft, seconds: number): OrbitState {
  const a = semiMajorAxisKm(craft);
  const e = eccentricity(craft);
  const turns = seconds / periodSeconds(craft) + craft.phase;
  const meanAnomaly = (turns - Math.floor(turns)) * Math.PI * 2;
  const E = eccentricAnomaly(meanAnomaly, e);
  const trueAnomaly = 2 * Math.atan2(
    Math.sqrt(1 + e) * Math.sin(E / 2),
    Math.sqrt(1 - e) * Math.cos(E / 2),
  );
  const radiusKm = a * (1 - e * Math.cos(E));

  // Angle from the ascending node, measured in the orbital plane.
  const u = trueAnomaly + rad(craft.perigeeArgDeg);
  const node = rad(craft.nodeDeg);
  const inc = rad(craft.inclinationDeg);
  const cosU = Math.cos(u);
  const sinU = Math.sin(u);
  // n points at the ascending node; m is 90° further along the orbit.
  // A prograde orbit runs the same way Earth turns (from +z towards +x).
  const direction: [number, number, number] = [
    Math.sin(node) * cosU + Math.cos(node) * Math.cos(inc) * sinU,
    Math.sin(inc) * sinU,
    Math.cos(node) * cosU - Math.sin(node) * Math.cos(inc) * sinU,
  ];

  return {
    direction,
    radiusKm,
    altitudeKm: radiusKm - EARTH_RADIUS_KM,
    speedKmS: Math.sqrt(EARTH_MU * (2 / radiusKm - 1 / a)),
    trueAnomalyRad: trueAnomaly,
  };
}

/** Polar radius from Earth's centre for a true anomaly on this orbit, km. */
export function radiusAtTrueAnomalyKm(craft: Spacecraft, trueAnomalyRad: number): number {
  const a = semiMajorAxisKm(craft);
  const e = eccentricity(craft);
  return (a * (1 - e * e)) / (1 + e * Math.cos(trueAnomalyRad));
}

/** Circular-orbit period for a given altitude above the surface, seconds. */
export function circularPeriodSeconds(altitudeKm: number): number {
  const a = EARTH_RADIUS_KM + altitudeKm;
  return 2 * Math.PI * Math.sqrt((a * a * a) / EARTH_MU);
}

/**
 * Distance from the globe's centre at which to draw a craft, where the globe
 * has radius 1. `exaggeration` 1 is true scale; larger values lift the orbits
 * off the surface so they can be told apart.
 */
export function displayRadius(altitudeKm: number, exaggeration: number): number {
  return 1 + (altitudeKm / EARTH_RADIUS_KM) * exaggeration;
}

/** Earth's rotation angle after `seconds`, radians. */
export function earthRotation(seconds: number): number {
  return (seconds / SIDEREAL_DAY_S) * Math.PI * 2;
}
