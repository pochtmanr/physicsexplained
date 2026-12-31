/** EXAM — Landau's two wells: order parameter, hump, and the growth a real fluid shows instead. */
import { landauBarrier, landauMinimum } from "@/lib/physics/thermodynamics/critical-figures";

export const inputs = {
  a: { value: 2.0, units: "J" },
  b: { value: 0.5, units: "J" },
  s: { value: 0.04, units: "" },
  n: { value: 4, units: "" },
  beta: { value: 0.326, units: "" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { a, b, s, n, beta } = inputs;
  const m = landauMinimum(-s.value, a.value, b.value);
  return { m_formula: m, m, hump: landauBarrier(-s.value, a.value, b.value) * 1e3, real: n.value ** beta.value };
}
