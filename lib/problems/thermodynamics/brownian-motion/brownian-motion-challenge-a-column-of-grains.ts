/**
 * CHALLENGE — A column of grains.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  r: { value: 0.212, units: "µm" },
  drho: { value: 206.7, units: "kg/m³" },
  g: { value: 9.81, units: "m/s²" },
  T: { value: 293, units: "K" },
  R: { value: 8.314, units: "J/(mol·K)" },
  h: { value: 90, units: "µm" },
  n_0: { value: 100, units: "" },
  n: { value: 12, units: "" },
};

export function solve(): Record<string, number> {
  const { r, drho, g, T, R, h, n_0, n } = inputs;
  const w = (4 / 3) * Math.PI * (r.value * 1e-6) ** 3 * drho.value * g.value;
  const H = h.value / Math.log(n_0.value / n.value);
  return { w: w * 1e17, H, N: (R.value * T.value) / (w * H * 1e-6) / 1e23 };
}
