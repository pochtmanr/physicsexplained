/** MEDIUM — The same two states joined by two paths; ΔU agrees, W and Q do not. */

export const inputs = {
  PA: { value: 200, units: "kPa" },
  VA: { value: 5, units: "L" },
  PB: { value: 300, units: "kPa" },
  VB: { value: 15, units: "L" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { PA, VA, PB, VB } = v;
  const dU = 1.5 * PB * VB - 1.5 * PA * VA;
  const W1 = PB * (VB - VA);
  const W2 = PA * (VB - VA);
  return { dU, W1, Q1: dU + W1, W2, Q2: dU + W2 };
}
