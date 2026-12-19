/**
 * EASY — The wavelength of the light mercury gives off.
 *
 * Electrons lose 4.9 eV to a mercury atom, which then emits the energy as one
 * photon. Find the photon's wavelength.
 *
 * Steps:
 *   1. λ = hc / E   (photon energy, E = hc/λ)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  E: { value: 4.9, units: "eV" },
  hc: { value: 1239.84, units: "eV·nm" },
};

export function solve(): Record<string, number> {
  const lambda = inputs.hc.value / inputs.E.value;
  return { lambda };
}
