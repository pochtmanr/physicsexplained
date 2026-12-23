/**
 * HARD — An X-ray photon, an electron and a neutron with the same wavelength.
 *
 * All three have the same momentum p = h/λ, so pc = hc/λ. Steps:
 *   1. E_x: E = pc
 *   2. K_e: K = (pc)²/(2 m_e c²)
 *   3. K_n: K = (pc)²/(2 m_n c²)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 0.165, units: "nm" },
  hc: { value: 1239.84, units: "eV·nm" },
  mc2_e: { value: 511.0, units: "keV" },
  mc2_n: { value: 939.57, units: "MeV" },
};

export function solve(): Record<string, number> {
  const pc = inputs.hc.value / inputs.lambda.value; // eV
  return {
    E_x: pc / 1e3,
    K_e: pc ** 2 / (2 * inputs.mc2_e.value * 1e3),
    K_n: (pc ** 2 / (2 * inputs.mc2_n.value * 1e6)) * 1e3,
  };
}
