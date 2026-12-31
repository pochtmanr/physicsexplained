/** EASY — Xenon 5.8 K below its critical point: distance and density gap in reduced units. */
import { reducedTemperature } from "@/lib/physics/thermodynamics/critical";

export const inputs = {
  T_c: { value: 289.7, units: "K" },
  T: { value: 283.9, units: "K" },
  rho_l: { value: 1646, units: "kg/m³" },
  rho_g: { value: 622, units: "kg/m³" },
  rho_c: { value: 1103, units: "kg/m³" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { T_c, T, rho_l, rho_g, rho_c } = inputs;
  const gap = rho_l.value - rho_g.value;
  return { distance: -reducedTemperature(T.value, T_c.value), gap, reduced: gap / rho_c.value };
}
