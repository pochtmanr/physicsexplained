import { formatSi } from "@/lib/physics/format-si";
import { ELECTRON_VOLT } from "@/lib/physics/constants";
import { roundSig } from "@/components/playgrounds/motion-lab/format";
import type { ParticleId, Scale } from "./physics";

const SUPER = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/** 10 to a whole power, with raised digits. */
export function powerOfTen(n: number): string {
  return `10${n < 0 ? "⁻" : ""}${[...String(Math.abs(n))].map((d) => SUPER[Number(d)]).join("")}`;
}

/** A quantity as a number from 1 to 10 times a power of ten. */
export function scientific(value: number, unit: string): string {
  let n = Math.floor(Math.log10(Math.abs(value)));
  if (Math.abs(value / 10 ** n).toFixed(2) === "10.00") n += 1;
  return `${(value / 10 ** n).toFixed(2).replace("-", "−")} × ${powerOfTen(n)} ${unit}`;
}

/** A quantity to three figures: with an SI prefix from pico to giga, as a power of ten beyond. A dash where it has no value, as on a charge. */
export function quantity(value: number, unit: string): string {
  if (!Number.isFinite(value)) return "—";
  const size = Math.abs(value);
  if (size === 0 || (size >= 0.9995e-12 && size < 0.9995e12)) return formatSi(value, unit);
  return scientific(value, unit);
}

const PREFIX: readonly [number, string][] = [[1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"]];

/** The unit for an axis that reaches `max`: divide the values by `factor` and write `text` after them. */
export function axisUnit(max: number, unit: string): { factor: number; text: string } {
  if (max >= 1e12 || (max > 0 && max < 1e-12)) {
    const n = Math.floor(Math.log10(max));
    return { factor: 10 ** n, text: `${powerOfTen(n)} ${unit}` };
  }
  const [factor, prefix] = PREFIX.find(([f]) => max >= f) ?? [1, ""];
  return { factor, text: `${prefix}${unit}` };
}

/** A round voltage with its sign: "+400 V", "−1.2 kV", "0 V". */
export function levelText(volts: number): string {
  const { factor, text } = axisUnit(Math.abs(volts), "V");
  const sign = volts > 0 ? "+" : volts < 0 ? "−" : "";
  return `${sign}${roundSig(Math.abs(volts) / factor)} ${text}`;
}

/** A charge in the unit of the scale, always with its sign: "+3 nC", "−0.5 nC", "+79 e". */
export function chargeText(q: number, scale: Scale): string {
  const sign = q > 0 ? "+" : q < 0 ? "−" : "";
  return `${sign}${roundSig(Math.abs(q))} ${scale.id === "bench" ? "nC" : "e"}`;
}

/** A length given in length units: centimetres on the bench, femtometres at a nucleus. */
export function placeText(units: number, scale: Scale): string {
  const text = scale.id === "bench" ? `${units.toFixed(1)} cm` : `${Math.round(units * 10)} fm`;
  return text.replace(/^-(?=0(\.0)? )/, "").replace("-", "−");
}

/** A distance in metres, finer than `placeText`. */
export function distanceText(metres: number, scale: Scale): string {
  return scale.id === "bench" ? `${(metres * 100).toFixed(2)} cm` : `${(metres * 1e15).toFixed(1)} fm`;
}

/** Energy in electronvolts for a single particle, in joules for a grain. */
export function energyUnit(particle: ParticleId): { unit: string; joules: number } {
  return particle === "dust" ? { unit: "J", joules: 1 } : { unit: "eV", joules: ELECTRON_VOLT };
}

export function energyText(joules: number, particle: ParticleId): string {
  const { unit, joules: one } = energyUnit(particle);
  return quantity(joules / one, unit);
}

export function angleText(degrees: number): string {
  const whole = Math.round(degrees);
  return `${whole === 0 || whole === -180 ? Math.abs(whole) : whole}°`.replace("-", "−");
}

/** A speed: plain up to 10 km/s, then as a power of ten. */
export function speedText(v: number): string {
  return v < 1e4 ? `${roundSig(v)} m/s` : scientific(v, "m/s");
}

/** "2.3 × 10⁸" or "40": how many times something is slowed. */
export function roundedFactor(factor: number): string {
  if (factor < 1000) return String(roundSig(factor, 2));
  const n = Math.floor(Math.log10(factor));
  return `${(factor / 10 ** n).toFixed(1)} × ${powerOfTen(n)}`;
}
