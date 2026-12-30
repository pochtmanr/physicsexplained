/** CHALLENGE — nλ³ of liquid helium at its boiling point, and where it would reach 2.612. */
import { thermalWavelength } from "@/lib/physics/thermodynamics/partition-function";
import { degeneracyParameter, degeneracyTemperature } from "@/lib/physics/thermodynamics/quantum-gases";

export const inputs: Record<string, { value: number; units: string }> = {
  rho: { value: 125, units: "kg/m³" },
  m: { value: 6.646e-27, units: "kg" },
  T: { value: 4.22, units: "K" },
};

export function solve(): Record<string, number> {
  const m = inputs.m.value;
  const T = inputs.T.value;
  const n = inputs.rho.value / m;
  return {
    n: n / 1e28,
    lambda: thermalWavelength(T, m) * 1e9,
    D: degeneracyParameter(n, T, m),
    T_c: degeneracyTemperature(n / 2.612, m),
  };
}
