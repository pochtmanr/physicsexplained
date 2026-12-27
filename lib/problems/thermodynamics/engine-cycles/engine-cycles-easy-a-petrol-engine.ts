/** EASY — Compression ratio, ideal efficiency and work of a petrol engine. */

export const inputs = {
  V1: { value: 540, units: "cm³" },
  V2: { value: 60, units: "cm³" },
  gamma: { value: 1.4, units: "" },
  Q_h: { value: 800, units: "J" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { V1, V2, gamma, Q_h } = v;
  const r = V1 / V2;
  // Heat out over heat in is the ratio of the temperatures before and after the compression.
  const wasted = 1 / Math.pow(r, gamma - 1);
  return { r, eta: 100 * (1 - wasted), W: Q_h - wasted * Q_h };
}
