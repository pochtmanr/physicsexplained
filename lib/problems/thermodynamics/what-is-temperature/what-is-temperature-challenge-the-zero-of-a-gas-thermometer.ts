/**
 * CHALLENGE — The zero of a gas thermometer.
 *
 * A constant-volume gas thermometer reads 91.0 kPa in melting ice and
 * 124.3 kPa in steam. Find where its straight line reaches zero pressure,
 * and the temperature of a bath in which it reads 70.0 kPa.
 *
 * Steps:
 *   1. slope = (P₁₀₀ − P₀) / 100
 *   2. T_zero = −100 P₀ / (P₁₀₀ − P₀)
 *   3. T_x = 100 (P_x − P₀) / (P₁₀₀ − P₀)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P_0: { value: 91.0, units: "kPa" },
  P_100: { value: 124.3, units: "kPa" },
  P_x: { value: 70.0, units: "kPa" },
};

export function solve(): Record<string, number> {
  const span = inputs.P_100.value - inputs.P_0.value;
  return {
    slope: span / 100,
    T_zero: (-100 * inputs.P_0.value) / span,
    T_x: (100 * (inputs.P_x.value - inputs.P_0.value)) / span,
  };
}
