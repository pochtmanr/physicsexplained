/**
 * EXAM — Two symmetries, two conserved quantities, in a funnel.
 *
 * Steps:
 *   1. v_c = v_1 r_1 / r_2   (L_z conserved)
 *   2. v_2 = √(v_1² + 2 g h)   (energy conserved)
 *   3. v_s = √(v_2² − v_c²)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  r_1: { value: 0.4, units: "m" },
  v_1: { value: 1, units: "m/s" },
  r_2: { value: 0.2, units: "m" },
  h: { value: 0.3, units: "m" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { r_1, v_1, r_2, h, g } = { r_1: inputs.r_1.value, v_1: inputs.v_1.value, r_2: inputs.r_2.value, h: inputs.h.value, g: inputs.g.value };
  // Rotation symmetry about the axis: r times the speed around the axis is fixed.
  const v_c = (v_1 * r_1) / r_2;
  // Time symmetry: ½ v² + g z is fixed.
  const v_2 = Math.sqrt(v_1 ** 2 + 2 * g * h);
  // The two parts of the velocity are perpendicular.
  const v_s = Math.sqrt(v_2 ** 2 - v_c ** 2);
  return { v_c, v_2, v_s };
}
