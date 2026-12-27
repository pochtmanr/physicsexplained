/**
 * Density of liquid water between 0 °C and 40 °C at one atmosphere, and the
 * expansion coefficient that follows from it. Used by `WaterDensityScene`
 * (dictionary article thermal-expansion). React-free; the iOS port mirrors
 * this file.
 *
 * The formula and its five constants are those of M. Tanaka, G. Girard,
 * R. Davis, A. Peuto and N. Bignell, "Recommended table for the density of
 * water between 0 °C and 40 °C based on recent experimental reports",
 * Metrologia 38, 301–309 (2001), for air-free water of standard isotopic
 * composition:
 *
 *   ρ(t) = a₅ [1 − (t + a₁)² (t + a₂) / (a₃ (t + a₄))]
 */

const A1 = -3.983035; // °C
const A2 = 301.797; // °C
const A3 = 522528.9; // °C²
const A4 = 69.34881; // °C
const A5 = 999.97495; // kg/m³

/** Ends of the range the formula was fitted to, °C. */
export const WATER_DENSITY_MIN_C = 0;
export const WATER_DENSITY_MAX_C = 40;

/** Temperature at which water is densest, °C, and its density there, kg/m³. */
export const WATER_DENSEST_C = -A1;
export const WATER_MAX_DENSITY = A5;

/** Density of water at `celsius`, kg/m³. Valid from 0 °C to 40 °C. */
export function waterDensity(celsius: number): number {
  if (!(celsius >= WATER_DENSITY_MIN_C && celsius <= WATER_DENSITY_MAX_C)) {
    throw new RangeError("the formula holds from 0 °C to 40 °C");
  }
  return A5 * (1 - ((celsius + A1) ** 2 * (celsius + A2)) / (A3 * (celsius + A4)));
}

/** Volume of one kilogram of water, cm³. */
export function waterVolumePerKilogram(celsius: number): number {
  return 1e6 / waterDensity(celsius);
}

/**
 * Volume expansion coefficient β = −(1/ρ) dρ/dT, 1/K, from the exact
 * derivative of the formula. Negative below 3.98 °C, zero there, positive
 * above: 2.07 × 10⁻⁴ /K at 20 °C.
 */
export function waterExpansionCoefficient(celsius: number): number {
  const rho = waterDensity(celsius);
  const u = celsius + A1;
  const v = celsius + A2;
  const w = celsius + A4;
  // d/dt [u² v / w] = (2 u v + u²) / w − u² v / w²
  const slope = (-A5 / A3) * ((2 * u * v + u * u) / w - (u * u * v) / (w * w));
  return -slope / rho;
}
