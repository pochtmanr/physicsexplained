/**
 * EASY — the least heat for wiping one gigabyte (8 × 10⁹ bits) at 300 K. Energy per bit in zeptojoules (10⁻²¹ J).
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 8e9, units: "bits" },
  T: { value: 300, units: "K" },
  k: { value: 0.01380649, units: "zJ/K" },
};

export function solve(): Record<string, number> {
  const q = inputs.k.value * inputs.T.value * Math.LN2;
  return { q, Q: (inputs.N.value * q) / 1e9 };
}
