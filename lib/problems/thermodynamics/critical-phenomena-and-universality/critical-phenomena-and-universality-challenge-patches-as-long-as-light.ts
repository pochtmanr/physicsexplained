/** CHALLENGE — Correlation length of carbon dioxide, and how close to T_c it reaches half a wave of light. */
import { correlationLength } from "@/lib/physics/thermodynamics/critical";

export const inputs = {
  T_c: { value: 304.13, units: "K" },
  xi_0: { value: 0.15, units: "nm" },
  nu: { value: 0.63, units: "" },
  d: { value: 1.0, units: "K" },
  L: { value: 250, units: "nm" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { T_c, xi_0, nu, d, L } = inputs;
  const xi = correlationLength(d.value / T_c.value, nu.value, xi_0.value);
  const t = Math.exp(Math.log(xi_0.value / L.value) / nu.value);
  return { xi, dT: t * T_c.value * 1e3, growth: (L.value / xi) ** 3 };
}
