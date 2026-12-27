/**
 * EXAM — Cloud base and the foehn.
 *
 * Air at 28 °C with dew point 16 °C crosses a ridge 3 km higher, rains out, and sinks again.
 *
 * Steps:
 *   1. h: (T − T_d)/(Γ_dry − Γ_dew)
 *   2. T_base: T − Γ_dry h
 *   3. T_top: T_base − Γ_wet (H − h)
 *   4. T_down: T_top + Γ_dry H
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T: { value: 28, units: "°C" },
  T_d: { value: 16, units: "°C" },
  H: { value: 3, units: "km" },
  G_dry: { value: 9.8, units: "K/km" },
  G_dew: { value: 1.8, units: "K/km" },
  G_wet: { value: 6, units: "K/km" },
};

export function solve(): Record<string, number> {
  const { T, T_d, H, G_dry, G_dew, G_wet } = inputs;
  const h = (T.value - T_d.value) / (G_dry.value - G_dew.value);
  const T_base = T.value - G_dry.value * h;
  const T_top = T_base - G_wet.value * (H.value - h);
  const T_down = T_top + G_dry.value * H.value;
  return { h, T_base, T_top, T_down };
}
