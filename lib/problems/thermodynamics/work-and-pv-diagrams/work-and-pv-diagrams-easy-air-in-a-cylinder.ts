/** EASY — Air heated under a free piston at atmospheric pressure. */

export const inputs = {
  P: { value: 101.325, units: "kPa" },
  V1: { value: 2, units: "L" },
  V2: { value: 3.5, units: "L" },
  Q: { value: 532, units: "J" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { P, V1, V2, Q } = v;
  const W = P * (V2 - V1);
  return { W, dU: Q - W };
}
