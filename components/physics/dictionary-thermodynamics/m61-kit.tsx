"use client";

/** Parts shared by the figures of wave 6, term set 1. */
import { formatTick, niceTicks } from "@/components/physics/_shared";

const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** 10ⁿ as text. */
export const powerOf10 = (n: number) =>
  n === 0 ? "1" : n === 1 ? "10" : `10${n < 0 ? "⁻" : ""}${[...String(Math.abs(n))].map((d) => UP[Number(d)]).join("")}`;

/** "0.244", "12.5", "9.9 × 10⁻⁸" or "6.8 × 10³". */
export function compact(value: number): string {
  if (value === 0) return "0";
  if (value >= 0.01 && value < 1000) return String(Number(value.toPrecision(3)));
  const [mantissa, exponent] = value.toExponential(1).split("e");
  return `${mantissa} × ${powerOf10(Number(exponent))}`;
}

const pick = (value: number, units: readonly (readonly [number, string])[]) => {
  const [size, name] = units.find(([s]) => value >= s * 0.9995) ?? units[units.length - 1];
  return `${(value / size).toPrecision(3).replace(/\.0+$/, "")} ${name}`;
};
/** A length in µm, nm or pm. */
export const lengthText = (m: number) => pick(m, [[1e-6, "µm"], [1e-9, "nm"], [1e-12, "pm"]]);
/** A temperature in K, mK, µK or nK. */
export const kelvinText = (T: number) =>
  T >= 100 ? `${T.toFixed(0)} K` : pick(T, [[1, "K"], [1e-3, "mK"], [1e-6, "µK"], [1e-9, "nK"]]);

/** Round axis numbers from a to b. */
export function roundTicks(from: number, to: number, count: number) {
  const { ticks, step } = niceTicks(from, to, count);
  return ticks.map((at) => ({ at, text: formatTick(at, step).replace("-", "−") }));
}
