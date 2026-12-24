/**
 * The Lorentz factor over its whole range, from an airliner (γ − 1 ≈ 10⁻¹³) to an LHC proton (γ ≈ 7000).
 *
 * 1/√(1 − β²) − 1 loses every digit at small β, and β itself cannot tell fast particles apart near 1. Both ends are exact in the
 * variable p = γβ, which runs from 0 to infinity: γ = √(1 + p²), β = p/γ.
 */

import {
  EARTH_RADIUS_M,
  ELECTRON_MASS,
  ELECTRON_VOLT,
  GM_EARTH_SI,
  PROTON_MASS,
  SPEED_OF_LIGHT,
} from "@/lib/physics/constants";
import { gamma } from "./types";

export const DAY_S = 86400;

/** p = γβ for a speed v in m/s. */
export function gammaBeta(v: number): number {
  const beta = v / SPEED_OF_LIGHT;
  return gamma(beta) * beta;
}

export function gammaFrom(p: number): number {
  return Math.hypot(1, p);
}

export function betaFrom(p: number): number {
  return p / gammaFrom(p);
}

/** γ − 1 without cancellation. */
export function gammaExcess(p: number): number {
  return (p * p) / (gammaFrom(p) + 1);
}

/** 1 − β without cancellation: the gap below the speed of light. */
export function betaGap(p: number): number {
  const g = gammaFrom(p);
  return 1 / (g * (g + p));
}

/** Low-speed form of γ − 1: β²/2. */
export function gammaExcessLowSpeed(beta: number): number {
  return (beta * beta) / 2;
}

/** Time a moving clock records while `dt` passes in the frame where it moves: dt/γ. */
export function movingClockReading(dt: number, p: number): number {
  return dt / gammaFrom(p);
}

/** How far the moving clock falls behind while `dt` passes: dt(1 − 1/γ). */
export function movingClockLoss(dt: number, p: number): number {
  return (dt * gammaExcess(p)) / gammaFrom(p);
}

/** p of a particle from its kinetic energy (J) and mass (kg). */
export function gammaBetaFromKinetic(kinetic: number, mass: number): number {
  const excess = kinetic / (mass * SPEED_OF_LIGHT ** 2);
  return Math.sqrt(excess * (excess + 2));
}

/** p of a particle from its total energy (J) and mass (kg). */
export function gammaBetaFromEnergy(energy: number, mass: number): number {
  const g = energy / (mass * SPEED_OF_LIGHT ** 2);
  return Math.sqrt(g * g - 1);
}

export type GammaCaseId = "airliner" | "gps" | "iss" | "earth" | "parker" | "electron" | "muon" | "proton";

/** Real speeds. Each is the speed in the frame named, and only the effect of speed is counted, not that of gravity. */
export const GAMMA_CASES: readonly { id: GammaCaseId; p: number }[] = [
  // Boeing 787 cruise, Mach 0.85 = 903 km/h, relative to the air (no wind: to the ground).
  { id: "airliner", p: gammaBeta(903 / 3.6) },
  // GPS satellite, 3874 m/s relative to the Earth's centre: √(GM/a) for the semi-major axis a = 26 561.75 km in Ashby, Living Rev. Relativ. 6 (2003) 1.
  { id: "gps", p: gammaBeta(3874) },
  // Space Station: circular orbit 418 km up (perigee 413 km, apogee 423 km), relative to the Earth's centre.
  { id: "iss", p: gammaBeta(Math.sqrt(GM_EARTH_SI / (EARTH_RADIUS_M + 418e3))) },
  // The Earth round the Sun, mean 29.8 km/s (charter §3).
  { id: "earth", p: gammaBeta(29.8e3) },
  // Parker Solar Probe at perihelion, 24 December 2024: 692 000 km/h relative to the Sun.
  { id: "parker", p: gammaBeta(692000 / 3.6) },
  // Electron in a scanning electron microscope at 30 kV, the top of the usual range.
  { id: "electron", p: gammaBetaFromKinetic(30e3 * ELECTRON_VOLT, ELECTRON_MASS) },
  // CERN muon storage ring, γ = 29.3 (Bailey et al., Nature 268 (1977) 301).
  { id: "muon", p: Math.sqrt(29.3 ** 2 - 1) },
  // LHC proton, 6.8 TeV per beam since 2022.
  { id: "proton", p: gammaBetaFromEnergy(6.8e12 * ELECTRON_VOLT, PROTON_MASS) },
];

/**
 * A light clock (mirrors a distance L apart) as seen from a frame where it moves at β across its light. Time in units of the
 * clock's own tick 2L/c, lengths in units of L.
 */
export interface LightClockState {
  /** How far the clock has moved. */
  x: number;
  /** Height of the light above the lower mirror, 0 to 1. */
  y: number;
  /** What the clock reads: whole ticks and the part of the current one. */
  reading: number;
}

export function lightClockAt(t: number, beta: number): LightClockState {
  const reading = t / gamma(beta);
  const part = reading - Math.floor(reading);
  return { x: 2 * beta * t, y: 1 - Math.abs(1 - 2 * part), reading };
}
