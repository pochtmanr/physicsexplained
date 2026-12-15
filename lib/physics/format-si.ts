/**
 * A quantity written with an SI prefix and three significant figures:
 * formatSi(2.5e-5, "N") → "25.0 µN", formatSi(3.6, "N") → "3.60 N".
 * Zero is "0 N". Values outside 1e-12 … 1e12 fall back to exponent form.
 */
const PREFIXES: readonly [number, string][] = [
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
];

export function formatSi(value: number, unit: string, digits = 3): string {
  if (value === 0 || !Number.isFinite(value)) return `${Number.isFinite(value) ? 0 : value} ${unit}`;
  const abs = Math.abs(value);
  for (const [factor, prefix] of PREFIXES) {
    if (abs >= factor * 0.9995) {
      const scaled = value / factor;
      return `${scaled.toPrecision(digits).replace(/-/g, "−")} ${prefix}${unit}`;
    }
  }
  return `${value.toExponential(digits - 1).replace(/-/g, "−")} ${unit}`;
}
