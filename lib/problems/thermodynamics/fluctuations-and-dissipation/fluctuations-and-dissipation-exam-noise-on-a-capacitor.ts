/**
 * EXAM — Noise on a capacitor.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  C: { value: 1, units: "pF" },
  R: { value: 10, units: "kΩ" },
  T: { value: 300, units: "K" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
  e: { value: 1.602, units: "10⁻¹⁹ C" },
};

export function solve(): Record<string, number> {
  const { C, R, T, k, e } = inputs;
  const kT = k.value * 1e-23 * T.value;
  const farads = C.value * 1e-12;
  return {
    V: Math.sqrt(kT / farads) * 1e6,
    n: Math.sqrt(kT * farads) / (e.value * 1e-19),
    Df: 1 / (4 * R.value * 1e3 * farads) / 1e6,
  };
}
