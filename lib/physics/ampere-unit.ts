/**
 * The ampere: as a count of electrons (its definition since 2019) and as a
 * force between two wires (its definition from 1948 to 2019).
 */

import { ELEMENTARY_CHARGE } from "@/lib/physics/constants";

/** Electrons that pass each second in a current of `amperes`. */
export function electronsPerSecond(amperes: number): number {
  return amperes / ELEMENTARY_CHARGE;
}

/** Current of a pump that moves `perCycle` electrons, `frequency` times a second: I = n e f, amperes. */
export function pumpCurrent(frequency: number, perCycle: number): number {
  return perCycle * ELEMENTARY_CHARGE * frequency;
}

const smooth = (f: number) => {
  const x = Math.min(1, Math.max(0, f));
  return x * x * (3 - 2 * x);
};

/** Part of the cycle at which the electrons go over the exit barrier and count as delivered. */
export const PUMP_EXIT_PHASE = 0.65;
/** Places along the channel, 0 to 1. */
export const PUMP_X = { source: 0.16, entrance: 0.36, dot: 0.5, exit: 0.64, drain: 0.86 } as const;
/** Energies as parts of the highest the entrance barrier reaches. */
export const PUMP_SEA = 0.35;
const EXIT = 0.6;

/**
 * Energies in a tunable-barrier pump at a point of its cycle (0 to 1). The
 * exit barrier stays fixed. The entrance starts low, then rises and lifts the
 * dot between them with it, until the dot is above the exit.
 */
export function pumpEnergies(phase: number): { entrance: number; dot: number; exit: number } {
  const lift = smooth((phase - 0.25) / 0.27) - smooth((phase - 0.8) / 0.19);
  return { entrance: 0.2 + 0.8 * lift, dot: 0.08 + 0.64 * lift, exit: EXIT };
}

/** Height of the energy landscape at x along the channel (0 to 1). */
export function pumpLandscape(x: number, phase: number): number {
  const { entrance, dot, exit } = pumpEnergies(phase);
  const nodes: readonly (readonly [number, number])[] = [
    [0.25, 0],
    [PUMP_X.entrance, entrance],
    [PUMP_X.dot, dot],
    [PUMP_X.exit, exit],
    [0.75, 0],
  ];
  if (x <= 0.25 || x >= 0.75) return 0;
  const i = nodes.findIndex(([at]) => x <= at);
  const [x0, y0] = nodes[i - 1]!;
  const [x1, y1] = nodes[i]!;
  return y0 + (y1 - y0) * smooth((x - x0) / (x1 - x0));
}

/** Where the electrons of this cycle are: along the channel, and their energy. */
export function pumpElectron(phase: number): { x: number; energy: number } {
  const { dot } = pumpEnergies(phase);
  const inDot = dot + 0.07;
  const enter = smooth((phase - 0.03) / 0.2);
  // The middle of the way out is the exit barrier, reached at PUMP_EXIT_PHASE.
  const leave = smooth((phase - (PUMP_EXIT_PHASE - 0.12)) / 0.24);
  if (leave > 0) {
    const x = PUMP_X.dot + leave * 2 * (PUMP_X.exit - PUMP_X.dot);
    return { x, energy: inDot + (PUMP_SEA - inDot) * smooth(2 * leave - 1) };
  }
  return { x: PUMP_X.source + 0.04 + enter * (PUMP_X.dot - PUMP_X.source - 0.04), energy: PUMP_SEA + (inDot - PUMP_SEA) * smooth(enter * 2 - 1) };
}

/** Electrons delivered after `cycles` cycles (a fraction counts). */
export function electronsDelivered(cycles: number, perCycle: number): number {
  return perCycle * Math.max(0, Math.floor(cycles + 1 - PUMP_EXIT_PHASE + 1e-9));
}

const PREFIXES = [
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
  [1e-15, "f"],
  [1e-18, "a"],
] as const;

/** The largest SI prefix that keeps `value` at 1 or more. 999.6 rounds to 1000, so it steps up slightly early. */
export function siPrefix(value: number): { size: number; prefix: string } {
  const [size, prefix] = PREFIXES.find(([s]) => value >= s * 0.9995) ?? PREFIXES[PREFIXES.length - 1]!;
  return { size, prefix };
}

/** Three significant digits with a prefix: "87.3 pA", "200 nN/m". */
export function siText(value: number, unit: string): string {
  const { size, prefix } = siPrefix(value);
  return `${Number((value / size).toPrecision(3))} ${prefix}${unit}`;
}

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/** A large number as "6.24 × 10¹⁸", three significant digits. */
export function powerText(value: number): string {
  const [digits, exponent] = value.toExponential(2).split("e") as [string, string];
  const raised = [...String(Number(exponent))].map((c) => (c === "-" ? "⁻" : SUPERSCRIPT[Number(c)])).join("");
  return `${digits} × 10${raised}`;
}
