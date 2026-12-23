/**
 * CHALLENGE — Wavelength of a 300 keV electron.
 *
 * Steps:
 *   1. pc = √(K² + 2Kmc²), in keV
 *   2. lambda: λ = hc/pc, in pm
 *   3. excess of the slow formula h/√(2mK), in percent
 */

export const inputs: Record<string, { value: number; units: string }> = {
  K: { value: 300, units: "keV" },
  mc2: { value: 511, units: "keV" },
  hc: { value: 1239.84, units: "eV·nm" },
};

export function solve(): Record<string, number> {
  const K = inputs.K.value;
  const mc2 = inputs.mc2.value;
  const hc = inputs.hc.value;
  const pc = Math.sqrt(K * K + 2 * K * mc2);
  const lambda = hc / pc;
  const slow = hc / Math.sqrt(2 * K * mc2);
  return { pc, lambda, excess: (slow / lambda - 1) * 100 };
}
