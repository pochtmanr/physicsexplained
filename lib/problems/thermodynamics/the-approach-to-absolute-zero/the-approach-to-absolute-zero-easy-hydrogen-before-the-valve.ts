/**
 * EASY — the inversion temperature of hydrogen.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  a: { value: 0.0248, units: "Pa·m⁶/mol²" },
  b: { value: 2.66e-05, units: "m³/mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
  T: { value: 300, units: "K" },
};

export function solve(): Record<string, number> {
  const values = Object.fromEntries(Object.entries(inputs).map(([key, q]) => [key, q.value]));
  const { a, b, R, T } = values;
  const Tinv = (2 * a) / (R * b);
  return { Tinv, drop: T - Tinv };
}
