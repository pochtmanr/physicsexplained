/**
 * What the dictionary figures on wave speeds need: three dispersion relations
 * in the units their axes use, the two slopes at a point, and a group of
 * water waves over any depth. SI units unless a scale is named.
 */
import {
  deepWaterGravityWave,
  gaussianPacket,
  groupVelocity,
  nonDispersive,
  phaseVelocity,
  schrodingerFreeParticle,
  type PacketSample,
} from "@/lib/physics/dispersion";
import { ELECTRON_MASS, H_BAR, g_SI } from "@/lib/physics/constants";

// ---- DispersionRelationScene ----

export type WaveKind = "light" | "water" | "electron";

export interface WaveKindSpec {
  /** ω(k) in rad/s for k in 1/m. */
  omega: (k: number) => number;
  /** 1/m in one unit of the k axis, and the unit's name. */
  kScale: number;
  kUnit: string;
  /** rad/s in one unit of the ω axis. */
  omegaScale: number;
  /** Ends of the axes and the first position of the point, in axis units. */
  kMax: number;
  omegaMax: number;
  start: number;
}

export const WAVE_KINDS: Readonly<Record<WaveKind, WaveKindSpec>> = {
  light: { omega: nonDispersive(1), kScale: 1e6, kUnit: "µm⁻¹", omegaScale: 1e15, kMax: 16, omegaMax: 5, start: 12 },
  water: { omega: deepWaterGravityWave(g_SI), kScale: 1, kUnit: "m⁻¹", omegaScale: 1, kMax: 0.2, omegaMax: 1.5, start: 0.06 },
  electron: {
    omega: schrodingerFreeParticle(H_BAR, ELECTRON_MASS),
    kScale: 1e9,
    kUnit: "nm⁻¹",
    omegaScale: 1e15,
    kMax: 10,
    omegaMax: 6,
    start: 6,
  },
};

export interface SpeedsAt {
  /** rad/s */
  omega: number;
  /** m */
  wavelength: number;
  /** Slope of the line from the origin, ω/k, m/s. */
  phase: number;
  /** Slope of the tangent, dω/dk, m/s. */
  group: number;
}

/** Frequency, wavelength and both speeds at a wavenumber k in 1/m. */
export function speedsAt(omega: (k: number) => number, k: number): SpeedsAt {
  const w = omega(k);
  return {
    omega: w,
    wavelength: (2 * Math.PI) / k,
    phase: phaseVelocity(w, k),
    // The step follows k: the default 1e-4 would vanish beside k = 1e10.
    group: groupVelocity(omega, k, k * 1e-4),
  };
}

// ---- WaterWaveGroupScene ----

/** Gravity waves on water of any depth: ω² = gk tanh(kh). */
export function waterOmega(k: number, depth: number): number {
  return Math.sqrt(g_SI * k * Math.tanh(k * depth));
}

/** dω/dk = (ω/2k)(1 + 2kh/sinh 2kh): half the crest speed in deep water, all of it in shallow. */
export function waterGroupVelocity(k: number, depth: number): number {
  const a = 2 * k * depth;
  const correction = a > 500 ? 0 : a / Math.sinh(a);
  return (waterOmega(k, depth) / (2 * k)) * (1 + correction);
}

/** The group is 1.5 wavelengths long (σ of the squared envelope). */
export const GROUP_SIGMA = 1.5;
/** One run lasts this many wave periods, and the marked crest starts this many wavelengths behind the centre. */
export const GROUP_PERIODS = 10;
export const CREST_LAG = 3;

/** Surface height and envelope of the group, 1 at its first peak. */
export function waterGroup(xs: readonly number[], t: number, wavelength: number, depth: number): PacketSample[] {
  return gaussianPacket(xs, t, {
    k0: (2 * Math.PI) / wavelength,
    sigma: GROUP_SIGMA * wavelength,
    omega: (k) => waterOmega(k, depth),
    nModes: 61,
  });
}
