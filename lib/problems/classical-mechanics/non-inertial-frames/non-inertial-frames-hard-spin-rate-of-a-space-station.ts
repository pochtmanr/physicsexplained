/**
 * HARD — Artificial gravity from spin.
 *
 * Steps:
 *   1. ω = √(g / r)
 *   2. T = 2π √(r / g)
 *   3. v = √(g r)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  r: { value: 100, units: "m" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { r, g } = { r: inputs.r.value, g: inputs.g.value };
  // Centrifugal acceleration ω² r set equal to g.
  const omega = Math.sqrt(g / r);
  const T = (2 * Math.PI) / omega;
  const v = omega * r;
  return { omega, T, v };
}
