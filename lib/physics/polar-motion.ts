/**
 * Where the Earth's axis of rotation meets the ground near the North Pole:
 * the Chandler wobble, alone or with the yearly wobble added.
 *
 * Seen from above the pole both go round anticlockwise, the way the Earth
 * turns. Each is drawn as a circle of constant, typical size. The real sizes
 * change over the years: the Chandler wobble was about twice as large at some
 * times, and nearly vanished from 2015 to about 2020 (Yamaguchi and Furuya,
 * Earth, Planets and Space, 2024). The yearly path is also slightly oval.
 */

/** A rigid Earth (Euler), the real Earth (Chandler), and the real one with the yearly wobble. */
export type PolarMode = "rigid" | "real" | "yearly";

/** Euler's period for a rigid Earth, days. */
export const RIGID_PERIOD = 305;
/** Period of the Chandler wobble, days. */
export const CHANDLER_PERIOD = 433;
export const YEAR_DAYS = 365.25;

/** Radius of the free wobble, metres on the ground. */
export const CHANDLER_RADIUS = 3;
/** Radius of the yearly wobble, metres on the ground. */
export const YEARLY_RADIUS = 2.8;

/** One second of arc of latitude, metres on the ground. */
export const METRES_PER_ARCSEC = (6_371_000 * Math.PI) / 648_000;

/** Length of the figure's run: the yearly and the Chandler wobble are back in step after 6.4 years. */
export const RUN_DAYS = 2340;

export interface PolePoint {
  /** Metres from the mean pole towards the observatory. */
  toward: number;
  /** Metres from the mean pole towards the meridian 90° east of the observatory. */
  east: number;
}

/** The pole after a number of days, starting nearest the observatory. */
export function poleAt(mode: PolarMode, days: number): PolePoint {
  const free = (2 * Math.PI * days) / (mode === "rigid" ? RIGID_PERIOD : CHANDLER_PERIOD);
  let toward = CHANDLER_RADIUS * Math.cos(free);
  let east = CHANDLER_RADIUS * Math.sin(free);
  if (mode === "yearly") {
    const yearly = (2 * Math.PI * days) / YEAR_DAYS;
    toward += YEARLY_RADIUS * Math.cos(yearly);
    east += YEARLY_RADIUS * Math.sin(yearly);
  }
  return { toward, east };
}

/** Distance of the pole from its mean position, metres. */
export function poleOffset(mode: PolarMode, days: number): number {
  const { toward, east } = poleAt(mode, days);
  return Math.hypot(toward, east);
}

/** Change in the observatory's latitude, seconds of arc: up when the pole comes nearer. */
export function latitudeChange(mode: PolarMode, days: number): number {
  return poleAt(mode, days).toward / METRES_PER_ARCSEC;
}
