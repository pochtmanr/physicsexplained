/**
 * What the semi-major axis decides: the period and the energy of an orbit.
 * Distances are in astronomical units, times in years of 365.25 days and the
 * central mass in Suns. The orbiting body is taken to have negligible mass.
 */

/** Metres in an astronomical unit, exact since IAU 2012 Resolution B2. */
export const AU_M = 149_597_870_700;
/** Gravitational constant times the Sun's mass, m³/s² (IAU 2015 nominal). */
export const GM_SUN = 1.3271244e20;
const YEAR_S = 365.25 * 86400;

/** Time for one round, by Kepler's third law. The eccentricity is not needed. */
export function periodYears(a: number, suns = 1): number {
  return (2 * Math.PI * Math.sqrt((a * AU_M) ** 3 / (GM_SUN * suns))) / YEAR_S;
}

/** Kinetic plus gravitational energy of one kilogram in the orbit, J/kg. */
export function energyPerKilogram(a: number, suns = 1): number {
  return (-GM_SUN * suns) / (2 * a * AU_M);
}

/** Speed at distance r, m/s. */
export function speedAt(r: number, a: number, suns = 1): number {
  return Math.sqrt(((GM_SUN * suns) / AU_M) * (2 / r - 1 / a));
}

/** Distance when the orbiting body is nearest to the focus. */
export const nearest = (a: number, e: number) => a * (1 - e);

/** Distance when it is farthest. */
export const farthest = (a: number, e: number) => a * (1 + e);

/** Distance averaged over time, for one or more whole rounds. */
export const timeAverage = (a: number, e: number) => a * (1 + (e * e) / 2);

/** Share of the period spent farther out than the semi-major axis. */
export const shareBeyondAxis = (e: number) => 0.5 + e / Math.PI;
