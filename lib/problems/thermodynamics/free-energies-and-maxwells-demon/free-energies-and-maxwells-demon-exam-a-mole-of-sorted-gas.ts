/**
 * EXAM — a demon sorts one mole of a monatomic gas at 300 K into halves at 200 K and 400 K.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  C: { value: 6.236, units: "J/K" },
  Ta: { value: 200, units: "K" },
  Tb: { value: 400, units: "K" },
  T: { value: 300, units: "K" },
  k: { value: 1.380649e-23, units: "J/K" },
};

export function solve(): Record<string, number> {
  const { C, Ta, Tb, T, k } = inputs;
  const dS = C.value * Math.log((Ta.value * Tb.value) / T.value ** 2);
  return {
    dS,
    bits: -dS / (k.value * Math.LN2),
    Q: -T.value * dS,
    W: C.value * (Ta.value + Tb.value - 2 * Math.sqrt(Ta.value * Tb.value)),
  };
}
