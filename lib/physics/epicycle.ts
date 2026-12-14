/**
 * The deferent and epicycle in their simplest form: two uniform circular
 * motions in one plane, both anticlockwise, with the Earth at the centre.
 * Ptolemy's eccentric and equant are left out.
 *
 * Lengths are in deferent radii, times in days and angles in radians.
 */

export interface EpicycleModel {
  /** Epicycle radius / deferent radius, between 0 and 1. */
  ratio: number;
  /**
   * How many times the planet comes back to its point nearest the Earth while
   * the epicycle's centre goes round the deferent once.
   */
  loopsPerTrip: number;
  /** Days the epicycle's centre takes to go round the deferent. */
  deferentDays: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface EpicycleState {
  centre: Point;
  planet: Point;
  /** Earth–planet distance. */
  distance: number;
  retrograde: boolean;
}

export const EARTH_YEAR_DAYS = 365.256;

/** Mean distance from the Sun (AU) and sidereal period (days), modern values. */
export const PLANET_ORBITS = {
  mercury: { a: 0.3871, days: 87.969 },
  venus: { a: 0.7233, days: 224.701 },
  mars: { a: 1.5237, days: 686.98 },
  jupiter: { a: 5.2029, days: 4332.589 },
  saturn: { a: 9.5367, days: 10759.22 },
} as const;
export type EpicyclePlanet = keyof typeof PLANET_ORBITS;

/**
 * The epicycle model that matches a planet on a circular orbit. For an outer
 * planet the deferent is the planet's orbit and the epicycle stands for the
 * Earth's; for an inner planet it is the other way round.
 */
export function planetModel(planet: EpicyclePlanet): EpicycleModel {
  const { a, days } = PLANET_ORBITS[planet];
  return a > 1
    ? { ratio: 1 / a, loopsPerTrip: days / EARTH_YEAR_DAYS - 1, deferentDays: days }
    : { ratio: a, loopsPerTrip: EARTH_YEAR_DAYS / days - 1, deferentDays: EARTH_YEAR_DAYS };
}

/** Days from one nearest point to the next (the synodic period). */
export function loopDays(model: EpicycleModel): number {
  return model.deferentDays / model.loopsPerTrip;
}

/** Angle on the epicycle from the point farthest from the Earth. */
function anomaly(model: EpicycleModel, days: number): number {
  return (2 * Math.PI * days) / loopDays(model);
}

/**
 * The anomaly at which the planet stands still in the sky, between 0 and π:
 * it moves backwards from there to 2π minus the same angle, through its
 * nearest point at π. Null when it never goes backwards, which is the case
 * when ratio × (1 + loopsPerTrip) ≤ 1 (the theorem of Apollonius).
 */
export function stationaryAnomaly({ ratio, loopsPerTrip }: EpicycleModel): number | null {
  if (ratio * (1 + loopsPerTrip) <= 1) return null;
  const cos = -(1 + ratio * ratio * (1 + loopsPerTrip)) / (ratio * (2 + loopsPerTrip));
  return cos <= -1 ? null : Math.acos(cos);
}

/** State `days` after the planet was at its farthest point, at angle 0. */
export function epicycleState(model: EpicycleModel, days: number): EpicycleState {
  const turn = (2 * Math.PI * days) / model.deferentDays;
  const phi = anomaly(model, days);
  const centre = { x: Math.cos(turn), y: Math.sin(turn) };
  const planet = {
    x: centre.x + model.ratio * Math.cos(turn + phi),
    y: centre.y + model.ratio * Math.sin(turn + phi),
  };
  const still = stationaryAnomaly(model);
  return {
    centre,
    planet,
    distance: Math.hypot(planet.x, planet.y),
    retrograde: still !== null && Math.cos(phi) < Math.cos(still),
  };
}

/** Days of backward motion in each loop. */
export function retrogradeDays(model: EpicycleModel): number {
  const still = stationaryAnomaly(model);
  return still === null ? 0 : (1 - still / Math.PI) * loopDays(model);
}

export interface Interval {
  from: number;
  to: number;
}

/** The backward stretches between day 0 and `endDays`, cut off at the ends. */
export function retrogradeIntervals(model: EpicycleModel, endDays: number): Interval[] {
  const still = stationaryAnomaly(model);
  if (still === null) return [];
  const loop = loopDays(model);
  const edge = (still / (2 * Math.PI)) * loop;
  const out: Interval[] = [];
  for (let start = 0; start + edge < endDays; start += loop) {
    out.push({ from: start + edge, to: Math.min(endDays, start + loop - edge) });
  }
  return out;
}

// ---- The same planet seen from the Earth and from the Sun ----

/** Period in days of a circular orbit of radius `a` AU (Kepler's third law). */
export function orbitDays(a: number): number {
  return EARTH_YEAR_DAYS * Math.pow(a, 1.5);
}

/** The epicycle model of an outer planet at `a` AU (a > 1). */
export function outerPlanetModel(a: number): EpicycleModel {
  const days = orbitDays(a);
  return { ratio: 1 / a, loopsPerTrip: days / EARTH_YEAR_DAYS - 1, deferentDays: days };
}

const onCircle = (radius: number, turn: number): Point => ({
  x: radius * Math.cos(turn),
  y: radius * Math.sin(turn),
});

/**
 * Sun-centred positions in AU, `days` after an opposition, when the Sun, the
 * Earth and the planet stood in line along angle 0.
 */
export function sunCentred(a: number, days: number): { earth: Point; planet: Point } {
  return {
    earth: onCircle(1, (2 * Math.PI * days) / EARTH_YEAR_DAYS),
    planet: onCircle(a, (2 * Math.PI * days) / orbitDays(a)),
  };
}

/**
 * Earth-centred positions in AU for the same planet, from the deferent and
 * epicycle alone. `sun` goes round the Earth once a year.
 */
export function earthCentred(
  a: number,
  days: number,
): { centre: Point; planet: Point; sun: Point } {
  const model = outerPlanetModel(a);
  // Opposition is the nearest point, half a loop after the farthest one.
  const half = loopDays(model) / 2;
  const { centre, planet } = epicycleState(model, days + half);
  // Turn the picture so that the opposition is along angle 0.
  const back = -(2 * Math.PI * half) / model.deferentDays;
  const place = (p: Point): Point => ({
    x: a * (p.x * Math.cos(back) - p.y * Math.sin(back)),
    y: a * (p.x * Math.sin(back) + p.y * Math.cos(back)),
  });
  return {
    centre: place(centre),
    planet: place(planet),
    sun: onCircle(1, Math.PI + (2 * Math.PI * days) / EARTH_YEAR_DAYS),
  };
}

/** Direction of `to` seen from `from`, in radians from −π to π. */
export function lineOfSight(from: Point, to: Point): number {
  return Math.atan2(to.y - from.y, to.x - from.x);
}
