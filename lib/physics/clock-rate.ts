/** How heat and place change the rate of a pendulum clock. */

const DAY = 86400;

/** Linear thermal expansion near room temperature, per °C. */
export const ROD_EXPANSION = {
  steel: 11.5e-6,
  brass: 19e-6,
  invar: 1.2e-6,
} as const;
export type RodMetal = keyof typeof ROD_EXPANSION;

/**
 * Seconds a day gained (+) or lost (−) when the rod is `dT` °C warmer than
 * when the clock was set right. T ∝ √L, so a longer rod means a slower clock.
 */
export function rateFromTemperature(metal: RodMetal, dT: number): number {
  return DAY * (1 / Math.sqrt(1 + ROD_EXPANSION[metal] * dT) - 1);
}

/**
 * Normal gravity at sea level, in m/s², at a latitude in degrees: Somigliana's
 * closed formula with the WGS 84 constants.
 */
export function normalGravity(latitudeDeg: number): number {
  const s2 = Math.sin((latitudeDeg * Math.PI) / 180) ** 2;
  return (9.7803253359 * (1 + 0.00193185265241 * s2)) / Math.sqrt(1 - 0.00669437999013 * s2);
}

/** Where the clock is set right: the Paris Observatory. */
export const PARIS_LATITUDE = 48.84;
/** Where Jean Richer took his in 1672. */
export const CAYENNE_LATITUDE = 4.94;

/** Seconds a day gained (+) or lost (−) at a latitude by a clock set right in Paris. */
export function rateFromLatitude(latitudeDeg: number, reference = PARIS_LATITUDE): number {
  return DAY * (Math.sqrt(normalGravity(latitudeDeg) / normalGravity(reference)) - 1);
}
