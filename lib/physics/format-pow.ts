const SUPERSCRIPT: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

/**
 * A number in plain form when it is readable that way, else as
 * "1.27 × 10¹⁰". Three significant figures by default; minus signs are true
 * minus signs.
 */
export function formatPow(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return value > 0 ? "∞" : value < 0 ? "−∞" : "—";
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 0.01 && abs < 1e5) {
    let text = abs >= 1000 ? Math.round(value).toLocaleString("en-US") : value.toPrecision(digits);
    // With few digits toPrecision writes 300 as "3.0e+2".
    if (text.includes("e")) text = Number(text).toLocaleString("en-US");
    return text.replace(/-/g, "−");
  }
  const exp = Math.floor(Math.log10(abs));
  let mantissa = value / 10 ** exp;
  // Rounding can carry the mantissa to 10.0.
  if (Math.abs(Number(mantissa.toPrecision(digits))) >= 10) {
    mantissa /= 10;
    return `${mantissa.toPrecision(digits)} × 10${sup(exp + 1)}`.replace(/-/g, "−");
  }
  return `${mantissa.toPrecision(digits).replace(/-/g, "−")} × 10${sup(exp)}`;
}

function sup(n: number): string {
  return String(n)
    .split("")
    .map((c) => SUPERSCRIPT[c] ?? c)
    .join("");
}
