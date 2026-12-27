/**
 * HARD — A hand on steel and on wood.
 *
 * Skin at 33 °C (effusivity 1000 W·s^½/(m²·K)) touches a steel block and a
 * pine block, both at 20 °C. Find each block's effusivity and the contact
 * temperature the skin settles at.
 *
 * Steps:
 *   1. e_steel: √(kρc)
 *   2. Tc_steel: (e_skin T_skin + e_steel T_obj)/(e_skin + e_steel)
 *   3. e_wood: √(kρc)
 *   4. Tc_wood: the same average with e_wood
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T_skin: { value: 33, units: "°C" },
  T_obj: { value: 20, units: "°C" },
  e_skin: { value: 1000, units: "W·s^½/(m²·K)" },
  k_s: { value: 45, units: "W/(m·K)" },
  rho_s: { value: 7820, units: "kg/m³" },
  c_s: { value: 490, units: "J/(kg·K)" },
  k_w: { value: 0.12, units: "W/(m·K)" },
  rho_w: { value: 510, units: "kg/m³" },
  c_w: { value: 2500, units: "J/(kg·K)" },
};

export function solve(): Record<string, number> {
  const { T_skin, T_obj, e_skin, k_s, rho_s, c_s, k_w, rho_w, c_w } = inputs;
  const contact = (e: number) => (e_skin.value * T_skin.value + e * T_obj.value) / (e_skin.value + e);
  const e_steel = Math.sqrt(k_s.value * rho_s.value * c_s.value);
  const e_wood = Math.sqrt(k_w.value * rho_w.value * c_w.value);
  return { e_steel, Tc_steel: contact(e_steel), e_wood, Tc_wood: contact(e_wood) };
}
