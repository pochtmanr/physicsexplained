/**
 * CHALLENGE — How much energy nickel gives an electron that enters it.
 *
 * Steps:
 *   1. lambda_in: 2d sin θ = λ with θ = 90° − tilt, so λ = 2d cos(tilt)
 *   2. V_in: V = (k/λ)²
 *   3. V_0: V_in − V
 */

export const inputs: Record<string, { value: number; units: string }> = {
  d: { value: 0.08075, units: "nm" },
  tilt: { value: 22.0, units: "°" },
  V: { value: 54, units: "V" },
  k: { value: 1.2264, units: "nm·V^½" },
};

export function solve(): Record<string, number> {
  const lambda_in = 2 * inputs.d.value * Math.cos((inputs.tilt.value * Math.PI) / 180);
  const V_in = (inputs.k.value / lambda_in) ** 2;
  return { lambda_in, V_in, V_0: V_in - inputs.V.value };
}
