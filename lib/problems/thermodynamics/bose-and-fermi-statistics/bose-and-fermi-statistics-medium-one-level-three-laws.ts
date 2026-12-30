/** MEDIUM — One level 0.050 eV above the chemical potential at 300 K, for fermions and for bosons. */
import { boseEinsteinOccupation, fermiDiracOccupation } from "@/lib/physics/thermodynamics/distributions";

export const inputs: Record<string, { value: number; units: string }> = {
  d: { value: 0.05, units: "eV" },
  T: { value: 300, units: "K" },
  k: { value: 8.617e-5, units: "eV/K" },
};

export function solve(): Record<string, number> {
  const x = inputs.d.value / (inputs.k.value * inputs.T.value);
  const fd = fermiDiracOccupation(x);
  const be = boseEinsteinOccupation(x);
  return { x, fd, be, ratio: be / fd };
}
