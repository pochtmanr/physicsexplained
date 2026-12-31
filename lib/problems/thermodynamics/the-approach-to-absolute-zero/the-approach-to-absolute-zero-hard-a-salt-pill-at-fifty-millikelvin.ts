/**
 * HARD — chrome alum from 1.3 K and 2 T, and the field at which it stands at 50 mK.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Ti: { value: 1.3, units: "K" },
  Bi: { value: 2.0, units: "T" },
  b: { value: 0.041, units: "T" },
  Th: { value: 0.05, units: "K" },
};

export function solve(): Record<string, number> {
  const values = Object.fromEntries(Object.entries(inputs).map(([key, q]) => [key, q.value]));
  const { Ti, Bi, b, Th } = values;
  const Boff = Math.hypot(Bi, b);
  const total = (Boff * Th) / Ti;
  return { Boff, Tf: ((Ti * b) / Boff) * 1000, Bhold: Math.sqrt(total ** 2 - b ** 2) };
}
