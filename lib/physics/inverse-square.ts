/**
 * The inverse-square law and its limits: one amount of light spread over a
 * growing area, other falloff powers, and the two ways a real lamp departs
 * from the ideal (its own size near by, absorption far away).
 */

/** Strength at distance r, as a share of the strength at distance 1. */
export function relativeStrength(r: number, power: number): number {
  return Math.pow(r, -power);
}

/** How many times weaker the strength gets when the distance is doubled. */
export function doublingFactor(power: number): number {
  return Math.pow(2, power);
}

/** Dots on one unit square when `total` dots are spread over a square of side d. */
export function dotsPerUnitSquare(total: number, d: number): number {
  return total / (d * d);
}

export interface LampSetup {
  /** Luminous intensity straight ahead, cd. */
  intensity: number;
  /** Radius of the round, evenly glowing disc, m. 0 is a point source. */
  radius: number;
  /** Distance over which haze removes all but 1/e of the light, m; null in clear air. */
  hazeLength: number | null;
}

/** Illuminance of a point source in clear air, I/r², in lux. */
export function idealIlluminance(r: number, intensity: number): number {
  return intensity / (r * r);
}

/**
 * Illuminance in lux on the axis of a diffuse (Lambertian) disc, facing it.
 * A disc of luminance L gives πL·sin²θ with sin²θ = a²/(r² + a²), and its
 * intensity is I = πa²L, so E = I/(r² + a²). Haze multiplies that by
 * exp(−r/ℓ); light it scatters back into the path is not counted.
 */
export function lampIlluminance(r: number, lamp: LampSetup): number {
  const haze = lamp.hazeLength === null ? 1 : Math.exp(-r / lamp.hazeLength);
  return (lamp.intensity / (r * r + lamp.radius * lamp.radius)) * haze;
}

/** Share of the ideal 1/r² value that is missing, between 0 and 1. */
export function shortfall(r: number, lamp: LampSetup): number {
  return 1 - lampIlluminance(r, lamp) / idealIlluminance(r, lamp.intensity);
}
