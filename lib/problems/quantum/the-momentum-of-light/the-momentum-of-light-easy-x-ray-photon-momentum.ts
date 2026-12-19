/**
 * EASY — Momentum of a molybdenum K-alpha X-ray photon.
 *
 * Compton's X-rays had λ = 71.1 pm. Find the momentum of one photon.
 *
 * Steps:
 *   1. p: p = h/λ, in units of 10⁻²⁴ kg·m/s
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 71.1, units: "pm" },
  h: { value: 6.626e-34, units: "J·s" },
};

export function solve(): Record<string, number> {
  // In units of 10⁻²⁴ kg·m/s, so the answer is a plain number.
  const p = (inputs.h.value / (inputs.lambda.value * 1e-12)) * 1e24;
  return { p };
}
