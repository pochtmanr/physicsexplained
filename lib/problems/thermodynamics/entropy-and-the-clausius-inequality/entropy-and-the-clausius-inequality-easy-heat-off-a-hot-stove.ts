/**
 * EASY — Heat off a hot stove.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Q: { value: 5000, units: "J" },
  T_h: { value: 500, units: "K" },
  T_c: { value: 293, units: "K" },
};

export function solve(): Record<string, number> {
  const { Q, T_h, T_c } = inputs;
  const DS_h = -Q.value / T_h.value;
  const DS_c = Q.value / T_c.value;
  const DS = DS_h + DS_c;
  return { DS_h, DS_c, DS };
}
