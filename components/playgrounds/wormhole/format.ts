/** Numbers of the wormhole playground as readers see them. Pure, for the tests. */

const SUPER = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/** 4.8 × 10³⁶ */
export function power(value: number, locale: string, digits = 2): string {
  if (value === 0 || !Number.isFinite(value)) return "0";
  let exponent = Math.floor(Math.log10(Math.abs(value)));
  let mantissa = Number((value / 10 ** exponent).toPrecision(digits));
  if (Math.abs(mantissa) >= 10) {
    mantissa /= 10;
    exponent += 1;
  }
  const nf = new Intl.NumberFormat(locale, { maximumSignificantDigits: digits });
  if (exponent >= -3 && exponent < 5) return nf.format(value);
  const up = String(Math.abs(exponent)).split("").map((d) => SUPER[Number(d)]).join("");
  return `${nf.format(mantissa)} × 10${exponent < 0 ? "⁻" : ""}${up}`;
}

const AU = 1.495978707e11;

export function lengthParts(metres: number): { value: number; unit: "m" | "km" | "au" } {
  if (metres < 1000) return { value: metres, unit: "m" };
  if (metres < 0.1 * AU) return { value: metres / 1000, unit: "km" };
  return { value: metres / AU, unit: "au" };
}

export function speedParts(ms: number): { value: number; unit: "mps" | "kmps" | "c" } {
  if (ms < 1000) return { value: ms, unit: "mps" };
  if (ms < 2_997_924) return { value: ms / 1000, unit: "kmps" };
  return { value: ms / 299_792_458, unit: "c" };
}

export function timeParts(seconds: number): { value: number; unit: "us" | "ms" | "s" | "min" | "h" | "days" } {
  if (seconds < 1e-3) return { value: seconds * 1e6, unit: "us" };
  if (seconds < 1) return { value: seconds * 1e3, unit: "ms" };
  if (seconds < 120) return { value: seconds, unit: "s" };
  if (seconds < 7200) return { value: seconds / 60, unit: "min" };
  if (seconds < 172_800) return { value: seconds / 3600, unit: "h" };
  return { value: seconds / 86_400, unit: "days" };
}

/** What a stretch of so many g does to someone. */
export const verdict = (g: number) => (g < 1 ? "fine" : g < 10 ? "hard" : "deadly");

/** Time for the bridge's throat to go from widest to shut, for a mass in Suns. */
export const closingSeconds = (suns: number) => ((Math.PI / 2) * suns * 2953.25) / 299_792_458;

