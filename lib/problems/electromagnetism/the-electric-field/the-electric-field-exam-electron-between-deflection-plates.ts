/**
 * EXAM — An electron crossing the deflection plates of a cathode-ray tube.
 *
 * An electron enters the uniform field (1.5 × 10⁴ N/C) between two plates
 * 4.0 cm long, moving at 2.0 × 10⁷ m/s parallel to them. Find its
 * acceleration, the time it spends between the plates, and how far it is
 * deflected sideways.
 *
 * Steps:
 *   1. a = e·E / m        (F = qE, then Newton's second law)
 *   2. t = L / v₀         (the forward speed is unchanged)
 *   3. y = ½·a·t²         (sideways motion from rest)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  q_e: { value: 1.6e-19, units: "C" },
  m_e: { value: 9.11e-31, units: "kg" },
  E_0: { value: 1.5e4, units: "N/C" },
  v_0: { value: 2.0e7, units: "m/s" },
  L: { value: 0.04, units: "m" },
};

export function solve(): Record<string, number> {
  const F = inputs.q_e.value * inputs.E_0.value; // F = qE
  const a = F / inputs.m_e.value;
  const tSeconds = inputs.L.value / inputs.v_0.value;
  const y = 0.5 * a * tSeconds * tSeconds * 1e3; // mm
  return { a, t: tSeconds * 1e9, y }; // t in ns
}
