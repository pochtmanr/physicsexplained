/**
 * HARD — A noise thermometer.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Vt: { value: 1.75, units: "µV" },
  Va: { value: 1.2, units: "µV" },
  R: { value: 100, units: "Ω" },
  Df: { value: 1, units: "MHz" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const { Vt, Va, R, Df, k } = inputs;
  const V2 = (Vt.value * 1e-6) ** 2 - (Va.value * 1e-6) ** 2;
  return {
    V2: V2 * 1e12,
    T: V2 / (4 * k.value * 1e-23 * R.value * Df.value * 1e6),
    P: (V2 / (4 * R.value)) * 1e15,
  };
}
