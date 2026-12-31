/** EXAM — the temperature of the cosmic horizon, and when the background light reaches it. */

export const inputs = {
  hbar: { value: 1.0546e-34, units: "J·s" },
  H: { value: 1.81e-18, units: "1/s" },
  k_B: { value: 1.381e-23, units: "J/K" },
  T_0: { value: 2.725, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { hbar, H, k_B, T_0 } = inputs;
  const floor = (hbar.value * H.value) / (2 * Math.PI * k_B.value);
  const growth = T_0.value / floor;
  return { formula: floor, floor: floor * 1e30, growth, time: Math.log(growth) / H.value / 3.156e16 };
}
