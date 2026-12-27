/**
 * MEDIUM — Air in a diesel cylinder.
 *
 * Air at 300 K and 101 kPa is squeezed 16 times with no heat lost, γ = 1.4.
 *
 * Steps:
 *   1. T_2: T₁ r^(γ − 1)
 *   2. P_2: P₁ r^γ
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T_1: { value: 300, units: "K" },
  P_1: { value: 101, units: "kPa" },
  r: { value: 16, units: "" },
  gamma: { value: 1.4, units: "" },
};

export function solve(): Record<string, number> {
  const { T_1, P_1, r, gamma } = inputs;
  const T_2 = T_1.value * r.value ** (gamma.value - 1);
  const P_2 = P_1.value * r.value ** gamma.value;
  return { T_2, P_2 };
}
