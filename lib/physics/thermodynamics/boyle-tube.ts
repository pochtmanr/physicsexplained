/**
 * FIG.16a — Boyle's bent tube, with the readings he published.
 *
 * Robert Boyle, *A Defence of the Doctrine Touching the Spring and Weight of
 * the Air* (London, 1662), chapter V, "A Table of the Condensation of the
 * Air". Air sealed in the short arm of a J-shaped tube is squeezed by mercury
 * poured into the long arm. Lengths are in inches, as he gave them; the
 * height of the air is in his quarter-inch spaces.
 */

/** Height of the mercury that balanced the atmosphere that day, inches: 29⅛. */
export const BOYLE_ATMOSPHERE = 29 + 2 / 16;

/** [spaces of ¼ inch filled by the air, height of the mercury above it: inches, sixteenths]. */
const TABLE = [
  [48, 0, 0], [46, 1, 7], [44, 2, 13], [42, 4, 6], [40, 6, 3], [38, 7, 14], [36, 10, 2], [34, 12, 8],
  [32, 15, 1], [30, 17, 15], [28, 21, 3], [26, 25, 3], [24, 29, 11], [23, 32, 3], [22, 34, 15],
  [21, 37, 15], [20, 41, 9], [19, 45, 0], [18, 48, 12], [17, 53, 11], [16, 58, 2], [15, 63, 15],
  [14, 71, 5], [13, 78, 11], [12, 88, 7],
] as const;

export interface BoyleReading {
  /** Length of the air column, in quarter inches: the volume, in a tube of even bore. */
  spaces: number;
  /** Mercury in the long arm above the mercury in the short one, inches. */
  mercury: number;
  /** That height and the atmosphere together, inches of mercury. */
  pressure: number;
}

export const BOYLE_READINGS: readonly BoyleReading[] = TABLE.map(([spaces, inches, sixteenths]) => {
  const mercury = inches + sixteenths / 16;
  return { spaces, mercury, pressure: mercury + BOYLE_ATMOSPHERE };
});

/** Pressure × length at the first reading, before any mercury is added above the air. */
export const BOYLE_PRODUCT = BOYLE_READINGS[0]!.spaces * BOYLE_READINGS[0]!.pressure;

/** "What that pressure should be according to the hypothesis": inches of mercury. */
export function boyleHypothesis(spaces: number): number {
  return BOYLE_PRODUCT / spaces;
}

/** How far a reading lies above the hypothesis, as a fraction. */
export function boyleExcess(reading: BoyleReading): number {
  return reading.pressure / boyleHypothesis(reading.spaces) - 1;
}
