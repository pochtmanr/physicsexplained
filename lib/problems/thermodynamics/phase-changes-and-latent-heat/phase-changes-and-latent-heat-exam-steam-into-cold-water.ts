/**
 * EXAM — Steam into cold water.
 *
 * 10 g of steam at 100 °C condenses in 200 g of water at 20 °C in an
 * insulated cup. Find the final temperature, and compare with adding 10 g of
 * boiling water instead.
 *
 * Steps:
 *   1. Q_cond = m_s · L_v
 *   2. m_s L_v + m_s c (T_s − T) = m_w c (T − T_w)  →  T
 *   3. Without the latent heat: T′ = (m_s T_s + m_w T_w) / (m_s + m_w)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m_s: { value: 0.01, units: "kg" },
  m_w: { value: 0.2, units: "kg" },
  T_w: { value: 20, units: "°C" },
  T_s: { value: 100, units: "°C" },
  c: { value: 4.186, units: "kJ/(kg·K)" },
  L_v: { value: 2260, units: "kJ/kg" },
};

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, x]) => [k, x.value]));
  const Q_cond = v.m_s * v.L_v;
  const T = (Q_cond + v.m_s * v.c * v.T_s + v.m_w * v.c * v.T_w) / ((v.m_s + v.m_w) * v.c);
  const T_water_only = (v.m_s * v.T_s + v.m_w * v.T_w) / (v.m_s + v.m_w);
  return { Q_cond, T, T_water_only };
}
