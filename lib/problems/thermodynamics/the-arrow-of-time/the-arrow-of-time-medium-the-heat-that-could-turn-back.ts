/**
 * MEDIUM — 100 zJ of heat passes from 310 K to 290 K. How much likelier is that than the
 * same heat passing back? Energies in zeptojoules (10⁻²¹ J).
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Q: { value: 100, units: "zJ" },
  Th: { value: 310, units: "K" },
  Tc: { value: 290, units: "K" },
  k: { value: 0.01380649, units: "zJ/K" },
};

export function solve(): Record<string, number> {
  const dS = inputs.Q.value / inputs.Tc.value - inputs.Q.value / inputs.Th.value;
  const s = dS / inputs.k.value;
  return { dS, s, odds: Math.exp(s) };
}
