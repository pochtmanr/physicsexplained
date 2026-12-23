/** Number formats shared by the matter-wave figures. No React. */
import { superscript } from "@/components/physics/black-body-radiation/plot-helpers";

/** "1.14 × 10⁻³⁴". */
export function scientific(value: number, digits = 3): string {
  const [mantissa, exponent] = value.toExponential(digits - 1).split("e");
  return `${mantissa} × 10${superscript(Number(exponent))}`;
}

/** Three significant figures without an exponent for values from 0.01 to 9999. */
function plain(value: number): string {
  return value >= 100 ? value.toFixed(0) : value.toPrecision(3);
}

function withPrefix(value: number, unit: string, scales: readonly (readonly [number, string])[]): string {
  // Compared after rounding, so 0.99996 nm reads 1.00 nm and not 1000 pm.
  const rounded = Number(value.toPrecision(3));
  for (const [size, prefix] of scales) {
    if (rounded >= size * 0.9999) return `${plain(rounded / size)} ${prefix}${unit}`;
  }
  return `${scientific(value)} ${unit}`;
}

/** A length in metres with a prefix from fm to mm, or as a power of ten when smaller. */
export function formatLength(m: number): string {
  return withPrefix(m, "m", [[1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"], [1e-15, "f"]]);
}

/** An energy in electronvolts, µeV to MeV. */
export function formatEnergyEv(ev: number): string {
  return withPrefix(ev, "eV", [[1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"]]);
}

/** A speed: plain up to 9999 m/s, then as a power of ten. */
export function formatSpeed(v: number): string {
  return v < 9999.5 ? `${plain(v)} m/s` : `${scientific(v)} m/s`;
}
