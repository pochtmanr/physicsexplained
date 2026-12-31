/**
 * CHALLENGE — Doppler limit of sodium, and photons to stop an atom.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 3.82e-26, units: "kg" },
  lam: { value: 589, units: "nm" },
  w: { value: 9.8, units: "MHz" },
  h: { value: 6.626e-34, units: "J·s" },
  k: { value: 1.381e-23, units: "J/K" },
  v0: { value: 600, units: "m/s" },
};

export function solve(): Record<string, number> {
  const values = Object.fromEntries(Object.entries(inputs).map(([key, q]) => [key, q.value]));
  const { m, lam, w, h, k, v0 } = values;
  const TD = (h * w * 1e6) / (2 * k);
  const recoil = h / (m * lam * 1e-9);
  return { TD: TD * 1e6, v: Math.sqrt((k * TD) / m), N: v0 / recoil };
}
