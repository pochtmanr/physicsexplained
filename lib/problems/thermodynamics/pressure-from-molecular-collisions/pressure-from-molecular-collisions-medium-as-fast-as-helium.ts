/**
 * MEDIUM — Helium and nitrogen in a mixture at 300 K: their speeds, and how hot nitrogen must be
 * to move as fast as the helium.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T: { value: 300, units: "K" },
  R: { value: 8.314462618, units: "J/(mol·K)" },
  MHe: { value: 0.0040026, units: "kg/mol" },
  MN: { value: 0.0280134, units: "kg/mol" },
};

export function solve(): Record<string, number> {
  const { T, R, MHe, MN } = inputs;
  const v = Math.sqrt((3 * R.value * T.value) / MHe.value);
  const ratio = Math.sqrt(MN.value / MHe.value);
  return { v, ratio, TN: (v ** 2 * MN.value) / (3 * R.value) };
}
