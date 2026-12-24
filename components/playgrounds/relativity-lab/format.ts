import { formatSi } from "@/lib/physics/format-si";
import { C, excessOf } from "./physics";

const SUPERSCRIPT: Record<string, string> = {
  "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
};

/** 0.0000994 → "9.94 × 10⁻⁵". */
export function powerText(value: number, digits = 3): string {
  const [lead, power] = value.toExponential(digits - 1).split("e");
  return `${lead.replace("-", "−")} × 10${[...power.replace("+", "")].map((ch) => SUPERSCRIPT[ch]).join("")}`;
}

/** Between groups of digits: a space that keeps the number on one line. */
const GAP = "\u00a0";

/** Groups of three digits, counted from the point. */
function grouped(digits: string, fromEnd: boolean): string {
  return fromEnd ? digits.replace(/\B(?=(\d{3})+$)/g, GAP) : digits.replace(/(\d{3})(?=\d)/g, `$1${GAP}`);
}

/** β for reading: a power of ten far below 1, the distance from 1 close to it. */
export function betaText(beta: number): string {
  if (beta === 0) return "0";
  if (beta < 0.005) return powerText(beta);
  if (1 - beta < 1e-4) return `1 − ${powerText(1 - beta)}`;
  return beta > 0.99 ? String(Number(beta.toFixed(5))) : beta.toFixed(2);
}

/** γ to about four figures, or as 1 + a power of ten. */
export function gammaText(beta: number): string {
  const excess = excessOf(beta);
  if (excess === 0) return "1";
  if (excess < 0.001) return `1 + ${powerText(excess)}`;
  const gamma = 1 + excess;
  return gamma >= 100 ? String(Math.round(gamma)) : gamma.toPrecision(4);
}

/** γ written out: every zero, then three figures of what is above 1. */
export function gammaInFull(beta: number): string {
  const excess = excessOf(beta);
  if (excess === 0) return "1";
  if (excess >= 0.001) return gammaText(beta);
  const decimals = -Math.floor(Math.log10(excess)) + 2;
  return `1.${grouped(excess.toFixed(decimals).slice(2), false)}`;
}

export function speedText(beta: number): string {
  const v = beta * C;
  if (v < 1000) return `${Math.round(v)} m/s`;
  const km = v / 1000;
  return `${km < 100 ? km.toPrecision(3) : grouped(String(Math.round(km)), true)} km/s`;
}

/** A time, three figures. Below a millionth of the usual size it is rounding, not physics. */
export function timeText(seconds: number): string {
  const size = Math.abs(seconds);
  if (size < 1e-17) return "0 s";
  return size < 0.9995e-12 ? `${powerText(seconds)} s` : formatSi(seconds, "s");
}

/** What a clock loses in a day: hours or minutes when it is that much, else as `timeText`. */
export function lossText(seconds: number): string {
  if (seconds >= 3600) return `${(seconds / 3600).toPrecision(3)} h`;
  return seconds >= 60 ? `${(seconds / 60).toPrecision(3)} min` : timeText(seconds);
}

/** Ticks counted, whole and part. */
export function ticksText(ticks: number): string {
  if (ticks <= 0 || ticks >= 0.01) return ticks.toFixed(2);
  return ticks < 1e-6 ? powerText(ticks, 2) : ticks.toPrecision(2);
}

/** Microseconds with two decimals, for a clock that runs. */
export function microText(seconds: number): string {
  const text = (seconds * 1e6).toFixed(2);
  return `${Number(text) === 0 ? "0.00" : text.replace("-", "−")} µs`;
}

export function metresText(metres: number): string {
  const text = metres.toFixed(Math.abs(metres) < 99.95 ? 1 : 0);
  return `${Number(text) === 0 ? "0" : text.replace("-", "−")} m`;
}

/** An area, for the interval. */
export function squareText(value: number): string {
  const rounded = Math.round(value);
  if (rounded === 0) return "0 m²";
  return `${rounded < 0 ? "−" : ""}${grouped(String(Math.abs(rounded)), true)} m²`;
}
