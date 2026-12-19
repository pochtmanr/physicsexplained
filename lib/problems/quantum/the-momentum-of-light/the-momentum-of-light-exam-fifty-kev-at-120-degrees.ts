/**
 * EXAM — A 50 keV X-ray scattered through 120°.
 *
 * Steps:
 *   1. lambda: λ = hc/E (eV·nm / keV = pm)
 *   2. dlambda: Δλ = λ_C (1 − cos θ)
 *   3. E_prime: E′ = hc/(λ + Δλ)
 *   4. K: K = E − E′
 *   5. phi: cot φ = (1 + E/m_ec²) tan(θ/2)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  E: { value: 50.0, units: "keV" },
  theta: { value: 120, units: "°" },
  hc: { value: 1239.84, units: "eV·nm" },
  lambda_C: { value: 2.426, units: "pm" },
  mc2: { value: 511.0, units: "keV" },
};

export function solve(): Record<string, number> {
  const theta = (inputs.theta.value * Math.PI) / 180;
  const E = inputs.E.value;
  const lambda = inputs.hc.value / E;
  const dlambda = inputs.lambda_C.value * (1 - Math.cos(theta));
  const E_prime = inputs.hc.value / (lambda + dlambda);
  const cotPhi = (1 + E / inputs.mc2.value) * Math.tan(theta / 2);
  const phi = (Math.atan(1 / cotPhi) * 180) / Math.PI;
  return { lambda, dlambda, E_prime, K: E - E_prime, phi };
}
