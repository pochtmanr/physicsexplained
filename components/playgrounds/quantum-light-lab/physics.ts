/**
 * The Quantum Light Lab's own numbers. Every formula of the physics is
 * imported from lib/physics/quantum/* (blackbody.ts, blackbody-color.ts,
 * photoelectric.ts, bohr.ts); this file only adds what the playground needs
 * on top of them:
 *
 *   - potassium, which the topic's metal table does not list;
 *   - the bench's beam power and assumed quantum efficiency (illustrative);
 *   - the motion of a photoelectron across the gap of the tube;
 *   - plot ranges, the brightness of a line on the strip and the broken
 *     energy axis of the hydrogen level diagram.
 */

import {
  planckLambda,
  rayleighJeansLambda,
  stefanBoltzmannExitance,
  visibleFraction,
  wienPeakLambda,
} from "@/lib/physics/quantum/blackbody";
import {
  PHOTO_METALS,
  frequencyFromWavelength,
  maxKineticEnergyEv,
  photocurrentFraction,
  photonEnergyEvFromWavelength,
  photonRate,
  saturationPhotocurrent,
  stoppingVoltage,
  thresholdWavelength,
} from "@/lib/physics/quantum/photoelectric";
import { airRefractiveIndex, hydrogenEnergyEv, hydrogenLine } from "@/lib/physics/quantum/bohr";

/* ------------------------------------------------------------ black body */

/** Temperature slider range, K (log). 300 K is a room; 12 000 K a hot blue star. */
export const T_MIN = 300;
export const T_MAX = 12_000;

/** The spectrum plot's wavelength range, nm, on a log axis. */
export const PLOT_NM_MIN = 100;
export const PLOT_NM_MAX = 100_000;

export interface BlackbodyReadings {
  /** Wien peak of B_λ, nm. */
  peakNm: number;
  /** σT⁴, W/m². */
  exitance: number;
  /** Energy of a photon at the peak wavelength, eV (= 4.965 kT). */
  peakPhotonEv: number;
  /** Share of the power radiated between 380 and 750 nm. */
  visibleShare: number;
}

export function blackbodyReadings(T: number): BlackbodyReadings {
  const peakNm = wienPeakLambda(T) * 1e9;
  return {
    peakNm,
    exitance: stefanBoltzmannExitance(T),
    peakPhotonEv: photonEnergyEvFromWavelength(peakNm),
    visibleShare: visibleFraction(T),
  };
}

/**
 * Planck B_λ at λ (nm), per micrometre of wavelength, W·sr⁻¹·m⁻²·µm⁻¹ — the
 * unit the topic's FIG.01b uses.
 */
export function planckPerMicron(nm: number, T: number): number {
  return planckLambda(nm * 1e-9, T) * 1e-6;
}

/** Rayleigh–Jeans B_λ at λ (nm), per micrometre. */
export function rayleighJeansPerMicron(nm: number, T: number): number {
  return rayleighJeansLambda(nm * 1e-9, T) * 1e-6;
}

/** Wavelength (nm) at fraction f ∈ [0, 1] of the log plot axis. */
export function plotNmAt(f: number): number {
  return PLOT_NM_MIN * (PLOT_NM_MAX / PLOT_NM_MIN) ** f;
}

/** Fraction of the log plot axis at wavelength λ (nm). */
export function plotFractionOf(nm: number): number {
  return Math.log(nm / PLOT_NM_MIN) / Math.log(PLOT_NM_MAX / PLOT_NM_MIN);
}

/* -------------------------------------------------------------- photocell */

export type MetalId = "cs" | "k" | "na" | "zn" | "cu";

export interface LabMetal {
  id: MetalId;
  symbol: string;
  workFunctionEv: number;
}

/**
 * Potassium, added here because the topic's table (PHOTO_METALS) stops at
 * four metals. φ = 2.30 eV, polycrystalline, from H. B. Michaelson,
 * J. Appl. Phys. 48, 4729 (1977), the compilation the CRC table reproduces.
 */
export const POTASSIUM: LabMetal = { id: "k", symbol: "K", workFunctionEv: 2.3 };

/** The bench's cathodes, lowest work function first: Cs, K, Na, Zn, Cu. */
export const LAB_METALS: readonly LabMetal[] = [...PHOTO_METALS, POTASSIUM]
  .map((m) => ({ id: m.id, symbol: m.symbol, workFunctionEv: m.workFunctionEv }))
  .sort((a, b) => a.workFunctionEv - b.workFunctionEv);

export const METAL_IDS = ["cs", "k", "na", "zn", "cu"] as const satisfies readonly MetalId[];

export function labMetal(id: MetalId): LabMetal {
  const metal = LAB_METALS.find((m) => m.id === id);
  if (!metal) throw new Error(`unknown metal: ${id}`);
  return metal;
}

/** Wavelength slider range, nm: deep ultraviolet to near infrared. */
export const LAMBDA_MIN = 150;
export const LAMBDA_MAX = 900;

/** Collector voltage range, V. Negative retards the electrons. */
export const V_MIN = -7;
export const V_MAX = 3;

/** Beam power at 100 % intensity, W. An illustrative bench value. */
export const BEAM_POWER_MAX_W = 10e-6;

/**
 * Electrons freed per photon, assumed. Clean alkali surfaces reach a few per
 * cent, bare copper about 10⁻⁴; one in a thousand is a round middle value,
 * so the current is illustrative, its proportions are not.
 */
export const QUANTUM_EFFICIENCY = 1e-3;

export interface PhotocellReadings {
  photonEv: number;
  frequencyHz: number;
  /** Photons per second in the beam. */
  photonRate: number;
  aboveThreshold: boolean;
  kMaxEv: number;
  stoppingV: number;
  thresholdNm: number;
  /** Saturation photocurrent, A (0 below threshold). */
  saturationA: number;
  /** Saturation photocurrent at 100 % intensity for this wavelength, A: the I–V plot's scale. */
  fullSaturationA: number;
  /** Current at the set voltage, A. */
  currentA: number;
}

export function photocellReadings(
  lambdaNm: number,
  intensityPct: number,
  metal: LabMetal,
  collectorV: number,
): PhotocellReadings {
  const photonEv = photonEnergyEvFromWavelength(lambdaNm);
  const power = (BEAM_POWER_MAX_W * intensityPct) / 100;
  const phi = metal.workFunctionEv;
  const aboveThreshold = photonEv > phi;
  const stoppingV = stoppingVoltage(photonEv, phi);
  const saturationA = aboveThreshold ? saturationPhotocurrent(power, lambdaNm, QUANTUM_EFFICIENCY) : 0;
  const fullSaturationA = aboveThreshold
    ? saturationPhotocurrent(BEAM_POWER_MAX_W, lambdaNm, QUANTUM_EFFICIENCY)
    : 0;
  return {
    photonEv,
    frequencyHz: frequencyFromWavelength(lambdaNm),
    photonRate: power > 0 ? photonRate(power, lambdaNm) : 0,
    aboveThreshold,
    kMaxEv: maxKineticEnergyEv(photonEv, phi),
    stoppingV,
    thresholdNm: thresholdWavelength(phi),
    saturationA,
    fullSaturationA,
    currentA: aboveThreshold ? saturationA * photocurrentFraction(collectorV, stoppingV) : 0,
  };
}

/** Photocurrent (A) at collector voltage V, for the I–V curve. */
export function currentAt(collectorV: number, r: PhotocellReadings): number {
  return r.aboveThreshold ? r.saturationA * photocurrentFraction(collectorV, r.stoppingV) : 0;
}

/**
 * A photoelectron in the gap, in gap units: x = 0 at the cathode, 1 at the
 * collector. With the field uniform, its kinetic energy at x is
 * K(x) = K₀ + V·x (eV), so it reaches the collector exactly when K₀ > −V —
 * the stopping-voltage condition, e·V_s = K_max.
 */
export interface GapElectron {
  x: number;
  /** Velocity, gap units per second. */
  v: number;
  /** Height on the plates, 0–1. */
  y: number;
}

/** Drawing speed: an electron with 1 eV moves this many gap widths per second. */
export const GAP_SPEED_PER_SQRT_EV = 0.9;

/** Launch speed for kinetic energy K (eV): v = c₀√K. */
export function launchSpeed(kEv: number): number {
  return GAP_SPEED_PER_SQRT_EV * Math.sqrt(Math.max(0, kEv));
}

/** Acceleration in the gap for collector voltage V: a = c₀²V/2, so ½v²/c₀² changes by V per gap. */
export function gapAcceleration(collectorV: number): number {
  return (GAP_SPEED_PER_SQRT_EV * GAP_SPEED_PER_SQRT_EV * collectorV) / 2;
}

/** Exact step under constant acceleration. Returns "cathode", "collector" or null (still in the gap). */
export function stepElectron(e: GapElectron, collectorV: number, dt: number): "cathode" | "collector" | null {
  const a = gapAcceleration(collectorV);
  e.x += e.v * dt + 0.5 * a * dt * dt;
  e.v += a * dt;
  if (e.x >= 1) return "collector";
  if (e.x <= 0 && e.v <= 0) return "cathode";
  return null;
}

/** Furthest an electron of energy K gets into the gap (1 = it reaches the collector). */
export function reachOf(kEv: number, collectorV: number): number {
  if (collectorV >= 0) return 1;
  return Math.min(1, kEv / -collectorV);
}

/* ----------------------------------------------------------- spectrometer */

/** The strip's wavelength range, nm: the visible band, or 200–1000 nm. */
export const STRIP_VISIBLE: readonly [number, number] = [380, 750];
export const STRIP_WIDE: readonly [number, number] = [200, 1000];

/**
 * Brightness (0–1) of a line on the strip, from its relative intensity on a
 * log scale: three decades below the lamp's strongest line is the faintest
 * mark shown. The eye's response is closer to logarithmic than linear.
 */
export function lineBrightness(intensity: number, strongest: number): number {
  if (!(intensity > 0) || !(strongest > 0)) return 0;
  const decades = Math.log10(strongest / intensity);
  return Math.max(0.12, 1 - decades / 3.4);
}

/** Bohr's prediction for a hydrogen line, air wavelength (nm) above 200 nm. */
export function bohrAirNm(nUpper: number, nLower: number): number {
  const line = hydrogenLine(nUpper, nLower);
  return line.airNm ?? line.vacuumNm;
}

/**
 * Photon energy (eV) of a line from its air wavelength: λ_vac = n_air·λ_air,
 * E = hc/λ_vac. n_air is evaluated at the air wavelength, which changes it by
 * less than 10⁻⁸.
 */
export function lineEnergyEv(airNm: number): number {
  return photonEnergyEvFromWavelength(airNm * airRefractiveIndex(airNm));
}

/** Highest hydrogen level drawn in the diagram. */
export const H_LEVEL_MAX = 12;

/**
 * Hydrogen energy axis, broken between n = 1 and n = 2 so that the levels
 * the visible lines join (−3.4 eV to 0) get most of the height. Returns the
 * fraction of the diagram height above its bottom (0) for energy E (eV).
 */
export const LEVEL_BREAK_LOW = 0.16;
export const LEVEL_BREAK_GAP = 0.08;
export function levelFraction(energyEv: number): number {
  const e1 = hydrogenEnergyEv(1);
  const e2 = hydrogenEnergyEv(2);
  if (energyEv <= e2 - 0.3) {
    // n = 1 band: a short linear stretch around E₁.
    const t = (energyEv - (e1 - 0.4)) / 0.8;
    return Math.max(0, Math.min(LEVEL_BREAK_LOW, t * LEVEL_BREAK_LOW));
  }
  const lo = e2 - 0.3;
  const top = LEVEL_BREAK_LOW + LEVEL_BREAK_GAP;
  return top + ((energyEv - lo) / (0 - lo)) * (1 - top);
}
