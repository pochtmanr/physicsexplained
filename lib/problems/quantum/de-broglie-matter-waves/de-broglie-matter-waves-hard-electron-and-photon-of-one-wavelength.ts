/**
 * HARD — A photon and an electron with the same wavelength.
 *
 * Steps:
 *   1. E_photon: E = hc/λ, in keV
 *   2. K = (hc)²/(2mc²λ²), in eV
 *   3. ratio E/K
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 0.1, units: "nm" },
  hc: { value: 1239.84, units: "eV·nm" },
  mc2: { value: 511000, units: "eV" },
};

export function solve(): Record<string, number> {
  const lambda = inputs.lambda.value;
  const hc = inputs.hc.value;
  const mc2 = inputs.mc2.value;
  const pc = hc / lambda;
  const K = (pc * pc) / (2 * mc2);
  return { E_photon: pc / 1000, K, ratio: pc / K };
}
