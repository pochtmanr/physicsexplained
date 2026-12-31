/** HARD — The van der Waals critical point of carbon dioxide, and its volume against the measured one. */
import { vdwCriticalPoint } from "@/lib/physics/thermodynamics/critical";

export const inputs = {
  a: { value: 0.364, units: "Pa·m⁶/mol²" },
  b: { value: 42.7, units: "10⁻⁶ m³/mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
  M: { value: 44.01, units: "g/mol" },
  rho_c: { value: 467.6, units: "kg/m³" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { a, b, M, rho_c } = inputs;
  const point = vdwCriticalPoint(a.value, b.value * 1e-6);
  const V_c = point.vcMolar * 1e6;
  return { T_c: point.tcK, P_c: point.pcPa / 1e6, V_c, ratio: V_c / ((M.value * 1e3) / rho_c.value) };
}
