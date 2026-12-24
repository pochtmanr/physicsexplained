/**
 * MEDIUM — Wavelength and frequency from Hertz's nodes.
 *
 * Steps:
 *   1. lambda: three half wavelengths make x3
 *   2. f: f = c/λ
 *   3. lambda_p: λ/n_p in the pitch
 */

export const inputs = {
  x3: { value: 98, units: "cm" },
  c: { value: 299792, units: "km/s" },
  n_p: { value: 1.69, units: "" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const lambda = (2 * inputs.x3.value) / 3; // cm
  const f = (inputs.c.value * 1000) / (lambda / 100); // Hz
  return { lambda, f: f / 1e6, lambda_p: lambda / inputs.n_p.value };
}
