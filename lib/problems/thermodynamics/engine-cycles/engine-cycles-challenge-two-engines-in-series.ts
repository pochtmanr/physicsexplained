/** CHALLENGE — A combined cycle in which part of the exhaust heat is lost. */

export const inputs = {
  eta_1: { value: 0.4, units: "" },
  eta_2: { value: 0.35, units: "" },
  f: { value: 0.85, units: "" },
  P: { value: 600, units: "MW" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { eta_1, eta_2, f, P } = v;
  // Follow one unit of fuel heat through the plant.
  const passed = 1 - eta_1;
  const work = eta_1 + eta_2 * (f * passed);
  const fuel = P / work;
  return { eta_formula: work, eta: 100 * work, fuel, waste: fuel - P };
}
