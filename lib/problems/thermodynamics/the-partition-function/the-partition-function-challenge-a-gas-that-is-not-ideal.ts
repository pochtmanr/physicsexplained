/**
 * CHALLENGE — A gas that is not ideal.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  V: { value: 1, units: "L" },
  T: { value: 300, units: "K" },
  R: { value: 8.314, units: "J/(mol·K)" },
  a: { value: 135.5, units: "kPa·L²" },
  b: { value: 0.032, units: "L" },
};

export function solve(): Record<string, number> {
  const { V, T, R, a, b } = inputs;
  // 1 J = 1 kPa·L, so the units need no factors.
  const P = (R.value * T.value) / (V.value - b.value) - a.value / V.value ** 2;
  return { P_formula: P, P, E: 1.5 * R.value * T.value - a.value / V.value };
}
