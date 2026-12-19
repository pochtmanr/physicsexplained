/**
 * HARD — Kinetic energy of the recoil electron.
 *
 * A 71.1 pm photon scatters through 90° off a free electron at rest. How much
 * kinetic energy does the electron carry away?
 *
 * Steps:
 *   1. lambda_prime: λ′ = λ + λ_C (1 − cos θ)
 *   2. E_in: E = hc/λ (eV·nm / pm = keV)
 *   3. K: K = hc/λ − hc/λ′, in eV
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 71.1, units: "pm" },
  theta: { value: 90, units: "°" },
  lambda_C: { value: 2.426, units: "pm" },
  hc: { value: 1239.84, units: "eV·nm" },
};

export function solve(): Record<string, number> {
  const theta = (inputs.theta.value * Math.PI) / 180;
  const lambda = inputs.lambda.value;
  const lambda_prime = lambda + inputs.lambda_C.value * (1 - Math.cos(theta));
  const E_in = inputs.hc.value / lambda; // keV
  const E_out = inputs.hc.value / lambda_prime; // keV
  return { lambda_prime, E_in, K: (E_in - E_out) * 1000 };
}
