/**
 * EASY — A climber's work in kilocalories.
 *
 * A 70 kg climber gains 100 m of height. How much work is done against
 * gravity, in kilojoules and in kilocalories?
 *
 * Steps:
 *   1. W: W = m g h, in kJ
 *   2. kcal: W / 4.186 kJ per kcal
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 70, units: "kg" },
  h: { value: 100, units: "m" },
  g: { value: 9.81, units: "m/s²" },
  k: { value: 4.186, units: "kJ/kcal" },
};

export function solve(): Record<string, number> {
  const W = (inputs.m.value * inputs.g.value * inputs.h.value) / 1000; // kJ
  return { W, kcal: W / inputs.k.value };
}
