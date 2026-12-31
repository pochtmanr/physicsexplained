/** HARD — the staircase of magnetic cooling: step ratio from the fields, and steps to 1 µK. */
import { staircaseTemperature } from "@/lib/physics/thermodynamics/third-law";
import { stepRatio } from "@/lib/physics/thermodynamics/third-law-figures";

export const inputs = {
  T_0: { value: 100, units: "mK" },
  B: { value: 0.1, units: "T" },
  b: { value: 0.041, units: "T" },
  n: { value: 3, units: "" },
  T_x: { value: 0.001, units: "mK" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { T_0, B, n, T_x } = inputs;
  const ratio = stepRatio(B.value);
  return {
    ratio,
    third: staircaseTemperature(T_0.value, n.value, ratio),
    count: Math.log(T_x.value / T_0.value) / Math.log(ratio),
  };
}
