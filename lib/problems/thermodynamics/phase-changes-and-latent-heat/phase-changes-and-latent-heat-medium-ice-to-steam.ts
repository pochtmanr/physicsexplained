/**
 * MEDIUM — From ice to steam.
 *
 * 0.5 kg of ice at −20 °C is heated at 2 kW until it has all become steam at
 * 100 °C. Find the heat for the two warming legs, for the two changes of
 * phase, the total, and the time.
 *
 * Steps:
 *   1. Q_warm = m (c_ice ΔT_ice + c_w ΔT_w)
 *   2. Q_latent = m (L_f + L_v)
 *   3. Q = Q_warm + Q_latent
 *   4. t = Q / P
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.5, units: "kg" },
  c_ice: { value: 2.09, units: "kJ/(kg·K)" },
  c_w: { value: 4.186, units: "kJ/(kg·K)" },
  L_f: { value: 334, units: "kJ/kg" },
  L_v: { value: 2260, units: "kJ/kg" },
  dT_ice: { value: 20, units: "K" },
  dT_w: { value: 100, units: "K" },
  P: { value: 2, units: "kW" },
};

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, x]) => [k, x.value]));
  const Q_warm = v.m * (v.c_ice * v.dT_ice + v.c_w * v.dT_w);
  const Q_latent = v.m * (v.L_f + v.L_v);
  const Q_total = Q_warm + Q_latent;
  return { Q_warm, Q_latent, Q_total, t: Q_total / v.P / 60 };
}
