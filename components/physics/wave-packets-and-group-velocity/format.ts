/** Number formats shared by the FIG.09 figures. */

const SUPERSCRIPT: Record<string, string> = {
  "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
};
/** Seconds in a Julian year. */
export const YEAR = 365.25 * 86400;

/** "5.0 × 10⁵". */
export function scientific(value: number, digits = 1): string {
  const [mantissa, exponent] = value.toExponential(digits).split("e");
  const power = String(Number(exponent)).replace(/[-0-9]/g, (c) => SUPERSCRIPT[c]);
  return `${mantissa} × 10${power}`;
}

/** Two significant figures, plain between 0.1 and 1000. */
function short(value: number): string {
  if (value >= 99.5) return value.toFixed(0);
  return value >= 9.95 ? value.toFixed(0) : value.toFixed(1);
}

function withPrefix(value: number, units: readonly (readonly [number, string])[]): string {
  // 0.9995 rounds up to the next unit, so 999.6 nm reads 1.0 µm.
  const [size, unit] = units.find(([s]) => value >= s * 0.9995) ?? units[units.length - 1];
  return `${short(value / size)} ${unit}`;
}

const LENGTHS = [[1e3, "km"], [1, "m"], [1e-3, "mm"], [1e-6, "µm"], [1e-9, "nm"]] as const;
const TIMES = [[3600, "h"], [1, "s"], [1e-3, "ms"], [1e-6, "µs"], [1e-9, "ns"], [1e-12, "ps"], [1e-15, "fs"], [1e-18, "as"]] as const;
const SPEEDS = [[1e3, "km/s"], [1, "m/s"], [1e-3, "mm/s"]] as const;

export function formatLength(metres: number): string {
  if (metres >= 1e7) return `${scientific(metres / 1e3)} km`;
  return metres < 1e-10 ? `${(metres * 1e9).toFixed(2)} nm` : withPrefix(metres, LENGTHS);
}

/** `year` is the translated abbreviation, used from three months up. */
export function formatTime(seconds: number, year: string): string {
  const years = seconds / YEAR;
  if (years >= 1e4) return `${scientific(years)} ${year}`;
  if (years >= 0.25) return `${short(years)} ${year}`;
  if (seconds >= 86400) return `${short(seconds / 86400)} d`;
  return withPrefix(seconds, TIMES);
}

export function formatSpeed(metresPerSecond: number): string {
  return metresPerSecond < 1e-4 ? `${scientific(metresPerSecond)} m/s` : withPrefix(metresPerSecond, SPEEDS);
}
