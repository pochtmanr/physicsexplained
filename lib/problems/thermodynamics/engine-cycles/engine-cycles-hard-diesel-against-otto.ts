/** HARD — A Diesel cycle from its highest temperature, compared with an Otto cycle. */

export const inputs = {
  T1: { value: 310, units: "K" },
  r: { value: 20, units: "" },
  T3: { value: 2054, units: "K" },
  gamma: { value: 1.4, units: "" },
  r_petrol: { value: 10, units: "" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { T1, r, T3, gamma, r_petrol } = v;
  const T2 = T1 * Math.pow(r, gamma - 1);
  const rho = T3 / T2;
  // Expansion from V3 = rho V2 to V1 = r V2.
  const T4 = T3 * Math.pow(rho / r, gamma - 1);
  const eta = 100 * (1 - (T4 - T1) / (gamma * (T3 - T2)));
  return { T2, rho, T4, eta, eta_petrol: 100 * (1 - Math.pow(r_petrol, 1 - gamma)) };
}
