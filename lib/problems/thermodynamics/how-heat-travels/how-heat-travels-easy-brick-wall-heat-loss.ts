/**
 * EASY — Heat through a brick wall.
 *
 * A brick wall 0.20 m thick and 12 m² in area has its inner face at 18 °C and
 * its outer face at 2 °C. How much heat crosses it each second?
 *
 * Steps:
 *   1. dT: ΔT = T_in − T_out
 *   2. P: P = kAΔT/d
 */

export const inputs: Record<string, { value: number; units: string }> = {
  k: { value: 0.8, units: "W/(m·K)" },
  A: { value: 12, units: "m²" },
  d: { value: 0.2, units: "m" },
  T_in: { value: 18, units: "°C" },
  T_out: { value: 2, units: "°C" },
};

export function solve(): Record<string, number> {
  const dT = inputs.T_in.value - inputs.T_out.value;
  const P = (inputs.k.value * inputs.A.value * dT) / inputs.d.value;
  return { dT, P };
}
