/**
 * EXAM — The entropy of helium.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 6.646, units: "10⁻²⁷ kg" },
  T: { value: 300, units: "K" },
  P: { value: 100, units: "kPa" },
  h: { value: 6.626, units: "10⁻³⁴ J·s" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const { m, T, P, h, k, R } = inputs;
  // h/√(mkT) comes out in 10⁻⁹ m and kT/P in 10⁻²⁶ m³.
  const lam = (1000 * h.value) / Math.sqrt(2 * Math.PI * m.value * k.value * T.value);
  const v = (10 * k.value * T.value) / P.value;
  const S = R.value * (Math.log(v / (lam / 1000) ** 3) + 2.5);
  return { lam, v, S };
}
