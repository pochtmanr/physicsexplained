/**
 * HARD — Designing a mercury thermometer.
 *
 * A bulb holds 250 mm³ of mercury. The thread must move 1.5 mm for each
 * kelvin. Find the cross-section and the diameter of the bore.
 *
 * Steps:
 *   1. β_app = β_liquid − β_glass
 *   2. A = V β_app / s
 *   3. d = √(4A/π)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  V: { value: 250, units: "mm³" },
  beta_l: { value: 1.81e-4, units: "1/K" },
  beta_g: { value: 2.55e-5, units: "1/K" },
  s: { value: 1.5, units: "mm/K" },
};

export function solve(): Record<string, number> {
  const beta_app = inputs.beta_l.value - inputs.beta_g.value;
  const A = (inputs.V.value * beta_app) / inputs.s.value;
  return { beta_app, A_formula: A, A, d: Math.sqrt((4 * A) / Math.PI) };
}
