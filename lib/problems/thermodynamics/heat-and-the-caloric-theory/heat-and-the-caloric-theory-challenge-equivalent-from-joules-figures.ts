/**
 * CHALLENGE — The mechanical equivalent from Joule's own figures.
 *
 * Joule's 1850 paper gives, for the friction of water, a mean corrected work
 * of 6067.114 foot-pounds and a rise of 0.563209 °F in apparatus that warmed
 * like 6316 g of water. What is his result in joules per calorie?
 *
 * Steps:
 *   1. W: work in joules
 *   2. Q: heat in calories, m × ΔT with ΔT in kelvin
 *   3. J: W / Q
 */

export const inputs: Record<string, { value: number; units: string }> = {
  W_ftlb: { value: 6067.114, units: "ft·lb" },
  ftlb: { value: 1.35582, units: "J" },
  m_g: { value: 6316, units: "g" },
  dT_F: { value: 0.563209, units: "°F" },
};

export function solve(): Record<string, number> {
  const W = inputs.W_ftlb.value * inputs.ftlb.value;
  const Q = (inputs.m_g.value * inputs.dT_F.value * 5) / 9;
  return { W, Q, J: W / Q };
}
