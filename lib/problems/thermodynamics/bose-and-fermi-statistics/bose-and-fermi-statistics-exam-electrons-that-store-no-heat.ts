/** EXAM — Heat capacity of copper's electrons at 300 K, against a classical gas and against 3R. */
import { linearFermiHeatCapacity } from "@/lib/physics/thermodynamics/quantum-gases";

export const inputs: Record<string, { value: number; units: string }> = {
  E_F: { value: 7.0, units: "eV" },
  T: { value: 300, units: "K" },
  k: { value: 8.617e-5, units: "eV/K" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const T_F = inputs.E_F.value / inputs.k.value;
  const perElectron = linearFermiHeatCapacity(inputs.T.value / T_F);
  return {
    T_F,
    C_el: perElectron * inputs.R.value,
    suppression: 1.5 / perElectron,
    share: (perElectron / 3) * 100,
  };
}
