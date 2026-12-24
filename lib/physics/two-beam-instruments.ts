/** Interferometers as instruments: the two-beam pattern of a Michelson and the many-beam pattern of a Fabry–Pérot. */

/** Brightness (0 to 1) where two equal beams meet with the path difference `path`: bright at 0. */
export const twoBeamBrightness = (path: number, wavelength: number): number =>
  Math.cos((Math.PI * path) / wavelength) ** 2;

/** Bright fringes that pass when one mirror of a Michelson moves by `move`: the light crosses the change twice. */
export const fringesPassed = (move: number, wavelength: number): number => (2 * move) / wavelength;

/**
 * Brightness of the round fringes of a Michelson at the angle `theta` from the axis,
 * with mirrors a distance `gap` apart as seen through the splitter.
 */
export const ringBrightness = (gap: number, theta: number, wavelength: number): number =>
  twoBeamBrightness(2 * gap * Math.cos(theta), wavelength);

/** Coefficient of finesse F = 4R/(1 − R)² for two mirrors that each reflect the share R. */
export function finesseCoefficient(r: number): number {
  if (r < 0 || r >= 1) throw new RangeError(`finesseCoefficient: R must be in [0, 1) (got ${r})`);
  return (4 * r) / (1 - r) ** 2;
}

/** Share of the light a Fabry–Pérot lets through when its lossless mirrors are `gap` apart. */
export function fabryPerotTransmission(gap: number, wavelength: number, r: number): number {
  return 1 / (1 + finesseCoefficient(r) * Math.sin((2 * Math.PI * gap) / wavelength) ** 2);
}

/** Finesse: distance between two peaks divided by the width of one. */
export const finesse = (r: number): number => (Math.PI * Math.sqrt(r)) / (1 - r);

/** Width of a peak at half its height, as a change of the gap (same unit as the wavelength). Needs F ≥ 1. */
export const peakWidth = (wavelength: number, r: number): number =>
  (wavelength / Math.PI) * Math.asin(1 / Math.sqrt(finesseCoefficient(r)));
