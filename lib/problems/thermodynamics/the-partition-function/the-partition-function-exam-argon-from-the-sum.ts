/**
 * EXAM — Argon from the sum.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 66.34, units: "10⁻²⁷ kg" },
  T: { value: 300, units: "K" },
  P: { value: 100, units: "kPa" },
  h: { value: 6.626, units: "10⁻³⁴ J·s" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const { m, T, P, h, k, R } = inputs;
  // h/√(mkT) comes out in 10⁻⁹ m and 10 kT/P in 10⁻²⁷ m³.
  const lam = (1000 * h.value) / Math.sqrt(2 * Math.PI * m.value * k.value * T.value);
  const v = (10 * k.value * T.value) / P.value;
  const cells = v / (lam / 1000) ** 3;
  const lnZ = Math.log(cells) + 1;
  return {
    lam,
    cells: cells / 1e7,
    F: (-R.value * T.value * lnZ) / 1000,
    S: R.value * (lnZ + 1.5),
  };
}
