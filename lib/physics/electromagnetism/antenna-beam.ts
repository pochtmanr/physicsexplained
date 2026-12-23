/**
 * Antenna gain, for the two figures of its dictionary article.
 *
 * The beam is the smoothest one with a given peak: G(θ) = κ e^{κ cos θ} / sinh κ.
 * Its average over the whole sphere is exactly 1 for every κ, so sharpening
 * the beam moves power from one direction to another and adds none. κ = 0 is
 * an isotropic source.
 */

import { SPEED_OF_LIGHT } from "@/lib/physics/constants";

export const toDecibels = (ratio: number) => 10 * Math.log10(ratio);
export const fromDecibels = (db: number) => 10 ** (db / 10);

/** Peak gain of a half-wave dipole, dBi: the difference between dBi and dBd. */
export const DIPOLE_DBI = 2.15;

/** Peak gain (a ratio) of a beam of sharpness κ. */
export function peakGain(kappa: number): number {
  return kappa < 1e-9 ? 1 : (2 * kappa) / (1 - Math.exp(-2 * kappa));
}

/** Sharpness κ of the beam with a given peak gain (a ratio, 1 or more). */
export function beamSharpness(peak: number): number {
  let low = 0;
  let high = Math.max(peak, 1);
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (peakGain(mid) < peak) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

/** Gain (a ratio) at an angle from the axis of the beam. */
export function beamGain(angle: number, kappa: number): number {
  return peakGain(kappa) * Math.exp(kappa * (Math.cos(angle) - 1));
}

/** Full angle between the half-power directions, rad; null when the power never falls to half. */
export function halfPowerWidth(kappa: number): number | null {
  const cos = 1 - Math.LN2 / kappa;
  return kappa > 0 && cos >= -1 ? 2 * Math.acos(cos) : null;
}

/** Wavelength in metres of a frequency in hertz. */
export const wavelengthOf = (frequency: number) => SPEED_OF_LIGHT / frequency;

/** Area from which a dish collects, m²: its opening times the aperture efficiency. */
export function dishEffectiveArea(diameter: number, efficiency: number): number {
  return efficiency * Math.PI * (diameter / 2) ** 2;
}

/** Gain (a ratio) of a dish: 4πA/λ². */
export function dishGain(diameter: number, frequency: number, efficiency: number): number {
  return (4 * Math.PI * dishEffectiveArea(diameter, efficiency)) / wavelengthOf(frequency) ** 2;
}

/** Usual estimate of the half-power width of a dish, degrees: 70 λ/D. */
export function dishBeamwidth(diameter: number, frequency: number): number {
  return (70 * wavelengthOf(frequency)) / diameter;
}

export interface DishExample {
  key: string;
  /** Metres. */
  diameter: number;
  /** Hertz. */
  frequency: number;
  efficiency: number;
}

/** The efficiencies of the last two are the ones that give their measured gains, 48.2 and 74.2 dBi. */
export const DISHES: readonly DishExample[] = [
  { key: "home", diameter: 0.6, frequency: 12e9, efficiency: 0.65 },
  { key: "voyager", diameter: 3.66, frequency: 8.415e9, efficiency: 0.63 },
  { key: "deepSpace", diameter: 70, frequency: 8.42e9, efficiency: 0.69 },
];
