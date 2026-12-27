/**
 * HARD — Perrin's tracks.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  x2: { value: 50.2, units: "µm²" },
  t: { value: 30, units: "s" },
  eta: { value: 1.1, units: "mPa·s" },
  r: { value: 0.212, units: "µm" },
  T: { value: 290, units: "K" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const { x2, t, eta, r, T, R } = inputs;
  const D = x2.value / (2 * t.value);
  const k = (6 * Math.PI * eta.value * 1e-3 * r.value * 1e-6 * D * 1e-12) / T.value;
  return { D, k: k * 1e23, N: R.value / k / 1e23 };
}
