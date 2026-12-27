/**
 * EXAM — A stirrer that boils water.
 *
 * A 600 W stirrer churns 2.0 kg of water at 20 °C in an insulated vessel.
 * How much heat brings the water to 100 °C, how long does that take, and how
 * much water boils away in the next 5 minutes?
 *
 * Steps:
 *   1. Q: Q = m c (T_b − T_0), in kJ
 *   2. t: t = Q / P, in minutes
 *   3. steam: P t₂ / L_v, in grams
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P: { value: 600, units: "W" },
  m: { value: 2, units: "kg" },
  c: { value: 4186, units: "J/(kg·K)" },
  T0: { value: 20, units: "°C" },
  Tb: { value: 100, units: "°C" },
  L: { value: 2260, units: "kJ/kg" },
  t2: { value: 5, units: "min" },
};

export function solve(): Record<string, number> {
  const heat = inputs.m.value * inputs.c.value * (inputs.Tb.value - inputs.T0.value); // J
  const steamKg = (inputs.P.value * inputs.t2.value * 60) / (inputs.L.value * 1000);
  return { Q: heat / 1000, t: heat / inputs.P.value / 60, steam: steamKg * 1000 };
}
