/**
 * EASY — Argon at room temperature.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 6.634, units: "10⁻²⁶ kg" },
  T: { value: 300, units: "K" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const { m, T, k } = inputs;
  // k/m comes out in 10³ m²/(s²·K).
  const kT = (1000 * k.value * T.value) / m.value;
  return { vmp: Math.sqrt(2 * kT), vrms: Math.sqrt(3 * kT) };
}
