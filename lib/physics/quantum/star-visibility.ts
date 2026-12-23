/**
 * Fringe visibility of a star in Michelson's stellar interferometer
 * (dictionary figure for fringe-visibility).
 *
 * A star is taken as a uniformly bright disc. Each point of it makes its own
 * full fringes, shifted a little; their sum has contrast |2 J₁(x)/x| with
 * x = πθB/λ, for angular diameter θ and mirror separation B. Lengths in
 * metres, angles in radians.
 */

import { AIRY_FIRST_ZERO, ARCSEC_PER_RAD, besselJ1 } from "@/lib/physics/telescope";

/** One thousandth of an arcsecond, in radians. */
export const MILLIARCSECOND = 1 / (1000 * ARCSEC_PER_RAD);

/**
 * Michelson & Pease, Astrophys. J. 53, 249 (1921): the 20-foot beam, its fixed
 * fringe spacing, the effective wavelength they assumed for Betelgeuse, the
 * separation at which its fringes vanished (121 inches) and their diameter.
 */
export const MICHELSON_PEASE = {
  longestBaseline: 6.096,
  fringeSpacing: 0.02e-3,
  wavelength: 575e-9,
  vanishing: 121 * 0.0254,
  diameter: 47 * MILLIARCSECOND,
} as const;

/**
 * Strength of the fringes, with a sign: negative where bright and dark have
 * changed places, beyond the first vanishing. Its size is the visibility.
 */
export function discCoherence(baseline: number, diameter: number, wavelength: number): number {
  const x = (Math.PI * diameter * baseline) / wavelength;
  return x < 1e-6 ? 1 : (2 * besselJ1(x)) / x;
}

/** Mirror separation at which the fringes of a disc first vanish: 1.22 λ/θ. */
export function vanishingBaseline(diameter: number, wavelength: number): number {
  return ((AIRY_FIRST_ZERO / Math.PI) * wavelength) / diameter;
}

/** Brightness across the fringes, 1 on average. `x` counts fringes from the middle. */
export function fringeBrightness(x: number, coherence: number): number {
  return 1 + coherence * Math.cos(2 * Math.PI * x);
}
