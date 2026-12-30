/** HARD — Fermi energy and Fermi temperature of sodium from its density. */
import { fermiEnergy } from "@/lib/physics/thermodynamics/quantum-gases";

export const inputs: Record<string, { value: number; units: string }> = {
  rho: { value: 968, units: "kg/m³" },
  M: { value: 22.99, units: "g/mol" },
  N_A: { value: 6.022e23, units: "1/mol" },
  e: { value: 1.602e-19, units: "J/eV" },
  k_B: { value: 1.381e-23, units: "J/K" },
};

export function solve(): Record<string, number> {
  const n = (inputs.rho.value / (inputs.M.value * 1e-3)) * inputs.N_A.value;
  const E = fermiEnergy(n);
  return { n: n / 1e28, E_F: E / inputs.e.value, T_F: E / inputs.k_B.value };
}
