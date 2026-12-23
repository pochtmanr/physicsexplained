/**
 * MEDIUM — Two slits that do not let through the same number.
 *
 * Count rates 100 and 25 per minute for one slit at a time. The amplitudes are in
 * the ratio 10 : 5.
 *
 * Steps:
 *   1. R_max: (√R1 + √R2)²
 *   2. R_min: (√R1 − √R2)²
 *   3. V: (R_max − R_min)/(R_max + R_min)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  R1: { value: 100, units: "1/min" },
  R2: { value: 25, units: "1/min" },
};

export function solve(): Record<string, number> {
  const a1 = Math.sqrt(inputs.R1.value);
  const a2 = Math.sqrt(inputs.R2.value);
  const R_max = (a1 + a2) ** 2;
  const R_min = (a1 - a2) ** 2;
  return { R_max, R_min, V: (R_max - R_min) / (R_max + R_min) };
}
