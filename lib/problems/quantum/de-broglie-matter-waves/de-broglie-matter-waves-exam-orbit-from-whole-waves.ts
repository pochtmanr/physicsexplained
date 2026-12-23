/**
 * EXAM — Hydrogen's second orbit from whole waves.
 *
 * Steps:
 *   1. r = n²(hc)²/(4π² mc² ke²), in nm
 *   2. lambda: λ = 2πr/n, in nm
 *   3. K = ke²/2r, in eV
 *   4. E_total = K − ke²/r, in eV
 */

export const inputs: Record<string, { value: number; units: string }> = {
  n: { value: 2, units: "" },
  hc: { value: 1239.84, units: "eV·nm" },
  mc2: { value: 511000, units: "eV" },
  ke2: { value: 1.44, units: "eV·nm" },
};

export function solve(): Record<string, number> {
  const n = inputs.n.value;
  const hc = inputs.hc.value;
  const mc2 = inputs.mc2.value;
  const ke2 = inputs.ke2.value;
  const r = (n * n * hc * hc) / (4 * Math.PI ** 2 * mc2 * ke2);
  const K = ke2 / (2 * r);
  return { r, lambda: (2 * Math.PI * r) / n, K, E_total: K - ke2 / r };
}
