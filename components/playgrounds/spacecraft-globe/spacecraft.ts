/**
 * Four spacecraft that mark the first decades of the space age, with the
 * orbits they actually flew, and the Kepler maths to place them on those
 * orbits. Pure functions, no rendering.
 *
 * Perigee, apogee and inclination are historical values. The orientation of
 * each orbit in space (ascending node, argument of perigee) is illustrative:
 * it drifts from day to day, so no single value is "the" answer.
 */

/** Earth's gravitational parameter GM, km³/s². */
export const EARTH_MU = 398600.4418;
/** Earth's mean radius, km. */
export const EARTH_RADIUS_KM = 6371;
/** One rotation of Earth relative to the stars (a sidereal day), seconds. */
export const SIDEREAL_DAY_S = 86164.1;

export const SPACECRAFT_IDS = ["sputnik-1", "vostok-1", "hubble", "iss"] as const;
export type SpacecraftId = (typeof SPACECRAFT_IDS)[number];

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
  /** Marker and orbit colour. */
  color: string;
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
  },
};

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Half the long axis of the orbit, km (measured from Earth's centre). */
export function semiMajorAxisKm(craft: Spacecraft): number {
  return EARTH_RADIUS_KM + (craft.perigeeKm + craft.apogeeKm) / 2;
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
  };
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
