/**
 * HARD — Ionising the helium ion from n = 2.
 *
 * He⁺ has one electron and Z = 2. Find the energy needed to ionise it from
 * n = 2, and the longest wavelength of light that can do it.
 *
 * Steps:
 *   1. E_ion = Z² · 13.6 eV / n²
 *   2. λ_max = hc / E_ion
 */

export const inputs: Record<string, { value: number; units: string }> = {
  E_R: { value: 13.6, units: "eV" },
  Z: { value: 2, units: "" },
  n: { value: 2, units: "" },
  hc: { value: 1239.84, units: "eV·nm" },
};

export function solve(): Record<string, number> {
  const E_ion = (inputs.Z.value ** 2 * inputs.E_R.value) / inputs.n.value ** 2;
  return { E_ion, lambda: inputs.hc.value / E_ion };
}
