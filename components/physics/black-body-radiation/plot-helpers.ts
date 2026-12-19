/** Small helpers shared by the black-body figures. No React. */

const SUPERSCRIPT: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

/** An integer as Unicode superscript digits: −12 → "⁻¹²". */
export function superscript(n: number): string {
  return String(Math.round(n))
    .split("")
    .map((ch) => SUPERSCRIPT[ch] ?? ch)
    .join("");
}

/**
 * Splits an axis maximum into a power of ten and a mantissa range, so tick
 * labels stay short ("2", "4", …) and the axis title carries "×10ⁿ".
 */
export function axisPower(max: number): number {
  if (!(max > 0) || !Number.isFinite(max)) return 0;
  return Math.floor(Math.log10(max));
}

/** "×10ⁿ " prefix for an axis title, empty when n = 0. */
export function powerPrefix(n: number): string {
  return n === 0 ? "" : `×10${superscript(n)} `;
}

/** A wavelength in metres as "502 nm" or "9.66 µm" or "1.06 mm". */
export function formatWavelength(m: number): string {
  if (m < 1e-6) return `${(m * 1e9).toPrecision(3)} nm`;
  if (m < 1e-3) return `${(m * 1e6).toPrecision(3)} µm`;
  return `${(m * 1e3).toPrecision(3)} mm`;
}

/** A number with a true minus sign, fixed decimals. */
export function signed(v: number, decimals: number): string {
  return v.toFixed(decimals).replace("-", "−");
}

/** Round a temperature for display and state: 10 K steps below 10 000 K. */
export function roundKelvin(T: number): number {
  return Math.round(T / 10) * 10;
}

/** "5 780 K" style, with a thin space as the thousands separator. */
export function formatKelvin(T: number): string {
  return `${Math.round(T).toLocaleString("en-US").replace(/,/g, "\u2009")} K`;
}
