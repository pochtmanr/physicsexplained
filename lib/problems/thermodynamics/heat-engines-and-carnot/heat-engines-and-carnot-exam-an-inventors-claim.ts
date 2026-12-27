/** EXAM — A claimed engine tested by coupling it to a reversed Carnot engine. */

export const inputs = {
  Qh: { value: 1500, units: "J" },
  W: { value: 750, units: "J" },
  Th: { value: 480, units: "K" },
  Tc: { value: 300, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { Qh, W, Th, Tc } = v;
  const limit = 1 - Tc / Th;
  const Q_back = W / limit;
  return { eta: (100 * W) / Qh, eta_max: 100 * limit, Q_back, uphill: Q_back - Qh, W_max: Qh - (Qh * Tc) / Th };
}
