/**
 * The anomalous magnetic moment a = (g − 2)/2 of the electron and the muon:
 * how a spin outruns the motion in a storage ring, and how the measured and
 * predicted values compare.
 */

import { ALPHA_FINE } from "@/lib/physics/constants";

/** Fine-structure constant, CODATA 2022. */
export const ALPHA = ALPHA_FINE;
const LIGHT_SPEED = 299_792_458;

/** Schwinger's first correction, α/2π. */
export function schwingerTerm(alpha = ALPHA): number {
  return alpha / (2 * Math.PI);
}

/** The Fermilab ring: world average of a, orbit radius in metres. */
export const MUON_RING = { anomaly: 0.001165920715, radius: 7.112 } as const;

/** γ at which electric focusing fields do not disturb the spin: √(1 + 1/a). */
export function magicGamma(anomaly: number): number {
  return Math.sqrt(1 + 1 / anomaly);
}

/** The γ of the stored muons, 29.3. */
export const RING_GAMMA = magicGamma(MUON_RING.anomaly);

/**
 * Turns the spin gains on the momentum in one lap of a ring. In a magnetic
 * field the motion turns at eB/γm and the spin at (1 + aγ) times that.
 */
export function extraTurnsPerLap(anomaly: number, gamma: number): number {
  return anomaly * gamma;
}

/** Time of one lap, s. */
export function lapTime(radius: number, gamma: number): number {
  const beta = Math.sqrt(1 - 1 / (gamma * gamma));
  return (2 * Math.PI * radius) / (beta * LIGHT_SPEED);
}

/** How strongly the direction of the spin shows in the count, for the drawing. */
export const ASYMMETRY = 0.4;

/**
 * Fast positrons counted, against the average, when the spin is `angle`
 * radians ahead of the motion: most when the two point the same way.
 */
export function fastPositronRate(angle: number, asymmetry = ASYMMETRY): number {
  return 1 + asymmetry * Math.cos(angle);
}

// ---- Measured and predicted values ----

export type Particle = "muon" | "electron";
export type ValueKind = "measured" | "average" | "predicted";
export interface AnomalyValue {
  id: string;
  kind: ValueKind;
  /** Offset from the base of the particle, in its unit, and its standard uncertainty. */
  value: number;
  error: number;
}

/**
 * Each value is (base + value) × 10^exponent.
 *
 * Muon: Brookhaven 2006 and the averages from Aguillard et al. 2025
 * (arXiv:2506.03069), Fermilab 2021 (2104.03281) and 2023 (2308.06230), theory
 * from the 2020 and 2025 white papers (2006.04822, 2505.21476).
 * Electron: Hanneke et al. 2008 (0801.1134), Fan et al. 2023 (2209.13084),
 * theory with α from caesium and from rubidium (2505.21476, eq. 7.23).
 */
export const ANOMALY_DATA: Readonly<
  Record<Particle, { base: number; exponent: number; values: readonly AnomalyValue[]; reference: string }>
> = {
  muon: {
    base: 116_592_000,
    exponent: -11,
    reference: "world",
    values: [
      { id: "bnl2006", kind: "measured", value: 80, error: 63 },
      { id: "fnal2021", kind: "measured", value: 40, error: 54 },
      { id: "fnal2023", kind: "measured", value: 57, error: 25 },
      { id: "fnal2025", kind: "measured", value: 70.5, error: 14.8 },
      { id: "world", kind: "average", value: 71.5, error: 14.5 },
      { id: "theory2020", kind: "predicted", value: -190, error: 43 },
      { id: "theory2025", kind: "predicted", value: 33, error: 62 },
    ],
  },
  electron: {
    base: 1_159_652_180,
    exponent: -12,
    reference: "nw2023",
    values: [
      { id: "harvard2008", kind: "measured", value: 0.73, error: 0.28 },
      { id: "nw2023", kind: "average", value: 0.59, error: 0.13 },
      { id: "caesium", kind: "predicted", value: 1.59, error: 0.23 },
      { id: "rubidium", kind: "predicted", value: 0.238, error: 0.0874 },
    ],
  },
};

export function anomalyValue(particle: Particle, id: string): AnomalyValue {
  const found = ANOMALY_DATA[particle].values.find((v) => v.id === id);
  if (!found) throw new Error(`no value ${id} for the ${particle}`);
  return found;
}

/** Measured minus predicted, its uncertainty, and the gap in standard deviations. */
export function compare(measured: AnomalyValue, predicted: AnomalyValue) {
  const difference = measured.value - predicted.value;
  const error = Math.hypot(measured.error, predicted.error);
  return { difference, error, sigma: Math.abs(difference) / error };
}
