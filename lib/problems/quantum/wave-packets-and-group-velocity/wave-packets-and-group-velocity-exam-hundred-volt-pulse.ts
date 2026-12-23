/**
 * EXAM — A 100 V electron packet: its speed, its crests, its spreading.
 *
 * Steps:
 *   1. v_g: √(2eV/m)
 *   2. v_p: v/2 (kinetic energy only)
 *   3. v_rest: c²/v in units of c (rest energy counted)
 *   4. t_2: 2√3 mσ₀²/ħ
 *   5. d: v t₂
 */

export const inputs: Record<string, { value: number; units: string }> = {
  V: { value: 100, units: "V" },
  sigma_0: { value: 1, units: "nm" },
  e: { value: 1.602e-19, units: "C" },
  m: { value: 9.109e-31, units: "kg" },
  hbar: { value: 1.055e-34, units: "J·s" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const m = inputs.m.value;
  const v = Math.sqrt((2 * inputs.e.value * inputs.V.value) / m);
  const t = (2 * Math.sqrt(3) * m * (inputs.sigma_0.value * 1e-9) ** 2) / inputs.hbar.value;
  return { v_g: v / 1e6, v_p: v / 2 / 1e6, v_rest: inputs.c.value / v, t_2: t * 1e15, d: v * t * 1e9 };
}
