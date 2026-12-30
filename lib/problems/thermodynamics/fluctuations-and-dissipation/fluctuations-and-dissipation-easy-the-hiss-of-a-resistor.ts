/**
 * EASY — The hiss of a resistor.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  k: { value: 1.381, units: "10⁻²³ J/K" },
  T: { value: 295, units: "K" },
  R: { value: 47, units: "kΩ" },
  Df: { value: 20, units: "kHz" },
};

export function solve(): Record<string, number> {
  const { k, T, R, Df } = inputs;
  const V2 = 4 * k.value * 1e-23 * T.value * R.value * 1e3 * Df.value * 1e3;
  return { V2: V2 * 1e12, V: Math.sqrt(V2) * 1e6 };
}
