/**
 * EXAM — From C₆₀ to molecules of 25 000 u.
 *
 * Vienna 1999: C₆₀, 220 m/s, grating period 100 nm, detector 1.25 m behind it.
 * Vienna 2019: more than 25 000 u, wavelengths down to 53 fm.
 *
 * Steps:
 *   1. lambda: λ = h/(mv)
 *   2. dy: Δy = λL/d
 *   3. v_M: v = h/(Mλ) for the heavy molecule
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 720, units: "u" },
  v: { value: 220, units: "m/s" },
  d: { value: 100, units: "nm" },
  L: { value: 1.25, units: "m" },
  M: { value: 25000, units: "u" },
  lambda_M: { value: 53, units: "fm" },
  h: { value: 6.626e-34, units: "J·s" },
  u: { value: 1.6605e-27, units: "kg" },
};

export function solve(): Record<string, number> {
  const lambda = inputs.h.value / (inputs.m.value * inputs.u.value * inputs.v.value);
  const dy = (lambda * inputs.L.value) / (inputs.d.value * 1e-9);
  const v_M = inputs.h.value / (inputs.M.value * inputs.u.value * inputs.lambda_M.value * 1e-15);
  return { lambda: lambda * 1e12, dy: dy * 1e6, v_M };
}
