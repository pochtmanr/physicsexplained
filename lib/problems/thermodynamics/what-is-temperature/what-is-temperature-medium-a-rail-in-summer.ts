/**
 * MEDIUM — A rail in summer.
 *
 * A 25 m steel rail is laid at −10 °C. How much longer is it at 40 °C?
 *
 * Steps:
 *   1. ΔT = T₂ − T₁
 *   2. ΔL = α L ΔT, in millimetres
 */

export const inputs: Record<string, { value: number; units: string }> = {
  L: { value: 25, units: "m" },
  alpha: { value: 1.2e-5, units: "1/K" },
  T_1: { value: -10, units: "°C" },
  T_2: { value: 40, units: "°C" },
};

export function solve(): Record<string, number> {
  const dT = inputs.T_2.value - inputs.T_1.value;
  return { dT, dL: inputs.alpha.value * inputs.L.value * dT * 1000 };
}
