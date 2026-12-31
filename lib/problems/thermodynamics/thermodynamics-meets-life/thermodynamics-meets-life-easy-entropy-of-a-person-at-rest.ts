/** EASY — the entropy a resting person gives to the room. */

export const inputs = {
  P: { value: 83, units: "W" },
  T: { value: 293, units: "K" },
  t: { value: 24, units: "h" },
  L: { value: 334, units: "kJ/kg" },
  T_m: { value: 273, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { P, T, t, L, T_m } = inputs;
  const flow = P.value / T.value;
  const day = (flow * t.value * 3600) / 1000;
  return { flow, day, ice: (day * T_m.value) / L.value };
}
