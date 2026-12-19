/**
 * MEDIUM — Compton shift at 60°.
 *
 * Mo Kα X-rays (λ = 71.1 pm) scatter off graphite and are observed at 60°.
 * Find the shift and the wavelength of the shifted line.
 *
 * Steps:
 *   1. dlambda: Δλ = λ_C (1 − cos θ)
 *   2. lambda_prime: λ′ = λ + Δλ
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 71.1, units: "pm" },
  theta: { value: 60, units: "°" },
  lambda_C: { value: 2.426, units: "pm" },
};

export function solve(): Record<string, number> {
  const theta = (inputs.theta.value * Math.PI) / 180;
  const dlambda = inputs.lambda_C.value * (1 - Math.cos(theta));
  return { dlambda, lambda_prime: inputs.lambda.value + dlambda };
}
