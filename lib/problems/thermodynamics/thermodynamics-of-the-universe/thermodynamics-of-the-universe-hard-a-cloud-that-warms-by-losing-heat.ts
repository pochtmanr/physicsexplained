/** HARD — a cloud under its own gravity radiates and warms: entropy of the cloud and in all. */
import { contractingCloud } from "@/lib/physics/thermodynamics/cosmic-entropy";

export const inputs = {
  N: { value: 2.0e57, units: "" },
  T_1: { value: 1.0e5, units: "K" },
  T_2: { value: 2.0e5, units: "K" },
  T_s: { value: 3000, units: "K" },
  k_B: { value: 1.381e-23, units: "J/K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { N, T_1, T_2, T_s } = inputs;
  const { heat, cloud, total } = contractingCloud(N.value, T_1.value, T_2.value, T_s.value);
  return { heat, cloud, total };
}
