/** MEDIUM — A Carnot engine from its work, and two ways to raise its efficiency. */

export const inputs = {
  Th: { value: 450, units: "K" },
  Tc: { value: 300, units: "K" },
  W: { value: 1200, units: "J" },
  goal: { value: 40, units: "%" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { Th, Tc, W, goal } = v;
  const eta = (Th - Tc) / Th;
  const Qh = W / eta;
  const wanted = goal / 100;
  return { eta: 100 * eta, Qh, Qc: Qh - W, Tc_new: Th - wanted * Th, Th_new: Tc / (1 - wanted) };
}
