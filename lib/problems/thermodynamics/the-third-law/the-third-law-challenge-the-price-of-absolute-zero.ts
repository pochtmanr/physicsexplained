/** CHALLENGE — least work to take a kilogram of copper to absolute zero. */
import { leastWorkToZero } from "@/lib/physics/thermodynamics/third-law-figures";

export const inputs = {
  T_h: { value: 298.15, units: "K" },
  S: { value: 33.164, units: "J/(mol·K)" },
  H: { value: 5.007, units: "kJ/mol" },
  m: { value: 1.0, units: "kg" },
  M: { value: 63.55, units: "g/mol" },
  L: { value: 334, units: "kJ/kg" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { T_h, S, H, m, M, L } = inputs;
  const work = leastWorkToZero(T_h.value, S.value, H.value * 1e3) / 1e3;
  const block = ((m.value * 1e3) / M.value) * work;
  return { heat: (T_h.value * S.value) / 1e3, work, block, ice: block / L.value };
}
