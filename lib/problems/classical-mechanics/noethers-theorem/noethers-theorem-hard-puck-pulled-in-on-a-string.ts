/**
 * HARD — Rotation symmetry gives angular momentum conservation.
 *
 * Steps:
 *   1. L = m v_1 r_1
 *   2. v_2 = v_1 r_1 / r_2
 *   3. W = ½ m v_2² − ½ m v_1²
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.3, units: "kg" },
  r_1: { value: 0.8, units: "m" },
  v_1: { value: 1.5, units: "m/s" },
  r_2: { value: 0.2, units: "m" },
};

export function solve(): Record<string, number> {
  const { m, r_1, v_1, r_2 } = { m: inputs.m.value, r_1: inputs.r_1.value, v_1: inputs.v_1.value, r_2: inputs.r_2.value };
  const L = m * v_1 * r_1;
  const v_2 = L / (m * r_2);
  // The string does work: it is the gain in kinetic energy.
  const W = 0.5 * m * v_2 ** 2 - 0.5 * m * v_1 ** 2;
  return { L, v_2, W };
}
