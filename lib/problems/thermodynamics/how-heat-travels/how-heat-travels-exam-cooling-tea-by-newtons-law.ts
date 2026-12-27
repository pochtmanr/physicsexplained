/**
 * EXAM — Cooling tea by Newton's law.
 *
 * Tea at 80 °C stands in a 20 °C room and reaches 60 °C after 12 minutes.
 * Assuming Newton's law of cooling, find the time constant, the temperature
 * after 30 minutes, and the time at which the tea reaches 40 °C.
 *
 * Steps:
 *   1. tau: τ = t₁ / ln[(T_i − T₀)/(T₁ − T₀)]
 *   2. T_2: T₀ + (T_i − T₀) e^(−t₂/τ)
 *   3. t_3: τ ln[(T_i − T₀)/(T₃ − T₀)]
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T_i: { value: 80, units: "°C" },
  T_0: { value: 20, units: "°C" },
  T_1: { value: 60, units: "°C" },
  t_1: { value: 12, units: "min" },
  t_2: { value: 30, units: "min" },
  T_3: { value: 40, units: "°C" },
};

export function solve(): Record<string, number> {
  const { T_i, T_0, T_1, t_1, t_2, T_3 } = inputs;
  const excess = T_i.value - T_0.value;
  const tau = t_1.value / Math.log(excess / (T_1.value - T_0.value));
  const T_2 = T_0.value + excess * Math.exp(-t_2.value / tau);
  const t_3 = tau * Math.log(excess / (T_3.value - T_0.value));
  return { tau, T_2, t_3 };
}
