/** MEDIUM — Temperatures, heats and efficiency of an Otto cycle, leg by leg. */

export const inputs = {
  T1: { value: 300, units: "K" },
  T3: { value: 2000, units: "K" },
  r: { value: 8, units: "" },
  gamma: { value: 1.4, units: "" },
  C_V: { value: 20.8, units: "J/(mol·K)" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { T1, T3, r, gamma, C_V } = v;
  const factor = Math.pow(r, gamma - 1);
  const T2 = T1 * factor;
  const T4 = T3 / factor;
  const Q_h = (C_V * (T3 - T2)) / 1000;
  const Q_c = (C_V * (T4 - T1)) / 1000;
  return { T2, T4, Q_h, Q_c, eta: 100 * (1 - Q_c / Q_h) };
}
