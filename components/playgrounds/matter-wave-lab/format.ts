import { formatSi } from "@/lib/physics/format-si";
import type { ParticleId } from "./physics";

const SUPERSCRIPT: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};

/** 1.24 × 10⁻²². */
export function scientific(value: number, digits = 3): string {
  const [mantissa, power] = value.toExponential(digits - 1).split("e");
  const raised = [...String(Number(power))].map((ch) => SUPERSCRIPT[ch]).join("");
  return `${mantissa} × 10${raised}`;
}

/** Three significant figures, without the exponent form of toPrecision. */
export function roundSig(value: number, digits = 3): number {
  return Number(value.toPrecision(digits));
}

/** A length with the prefix its size calls for; centimetres from 1 cm to 1 m. */
export function lengthText(metres: number, digits = 3): string {
  if (metres >= 0.01 && metres < 1) return `${roundSig(metres * 100, digits)} cm`;
  return formatSi(metres, "m", digits);
}

/** "50.0 kV" for electrons, "214 m/s" for the others. */
export function driveText(particle: ParticleId, drive: number): string {
  return particle === "electron" ? formatSi(drive, "V") : `${Math.round(drive)} m/s`;
}

/** The unit an axis reaching `half` metres should use. */
export function axisUnit(half: number): { unit: string; perMetre: number } {
  if (half >= 0.02) return { unit: "cm", perMetre: 1e2 };
  if (half >= 0.9e-3) return { unit: "mm", perMetre: 1e3 };
  if (half >= 0.9e-6) return { unit: "µm", perMetre: 1e6 };
  return { unit: "nm", perMetre: 1e9 };
}

/** Particle symbols on the source and the picker. */
export const PARTICLE_SYMBOL: Readonly<Record<ParticleId, string>> = {
  electron: "e⁻",
  neutron: "n",
  helium: "He",
  c60: "C₆₀",
};
