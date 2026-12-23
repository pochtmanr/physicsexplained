/**
 * EASY — The 54-volt beam: wavelength from the angle, then from the voltage.
 *
 * Steps:
 *   1. lambda_meas: λ = D sin φ
 *   2. lambda_pred: λ = h/√(2 m e V) = 1.2264 nm·V^½ / √V
 */

export const inputs: Record<string, { value: number; units: string }> = {
  D: { value: 0.215, units: "nm" },
  phi: { value: 50, units: "°" },
  V: { value: 54, units: "V" },
  k: { value: 1.2264, units: "nm·V^½" },
};

export function solve(): Record<string, number> {
  const lambda_meas = inputs.D.value * Math.sin((inputs.phi.value * Math.PI) / 180);
  const lambda_pred = inputs.k.value / Math.sqrt(inputs.V.value);
  return { lambda_meas, lambda_pred };
}
