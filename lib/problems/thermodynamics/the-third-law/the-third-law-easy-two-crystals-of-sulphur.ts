/** EASY — sulphur's two crystals: the heat of transition from two sums of heat over temperature. */

export const inputs = {
  S_m: { value: 38.103, units: "J/(mol·K)" },
  S_r: { value: 37.015, units: "J/(mol·K)" },
  T: { value: 368.3, units: "K" },
  n: { value: 2.0, units: "mol" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { S_m, S_r, T, n } = inputs;
  const gap = S_m.value - S_r.value;
  return { gap, heat: n.value * T.value * gap };
}
