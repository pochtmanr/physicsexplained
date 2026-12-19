/**
 * Compton scattering from the quantum side (QM § 05 · FIG.03, the momentum of light).
 *
 * The relativistic derivation of the shift lives with the relativity topic
 * (`lib/physics/relativity/compton.ts`, page `relativity/compton-scattering`);
 * this module reuses its shift formula and adds what the quantum page needs:
 * the photon's momentum p = h/λ, the full momentum triangle of one collision
 * (incoming photon = scattered photon + recoil electron), the recoil
 * electron's kinetic energy and angle, the Compton edge, the shift for a
 * target of any mass (why scattering off a whole atom looks unshifted), and
 * a schematic two-peak spectrum for the spectrometer figure.
 *
 * Conventions (docs/quantum/charter.md §2): wavelengths in metres inside the
 * functions, angles in radians; the scattering angle θ is measured from the
 * incident direction, the scattered photon leaves on the +y side and the
 * electron recoils on the −y side at angle φ below the axis.
 *
 * Constants only from `@/lib/physics/constants`.
 */

import {
  ATOMIC_MASS_UNIT,
  ELECTRON_MASS,
  PLANCK_CONSTANT,
  SPEED_OF_LIGHT,
} from "@/lib/physics/constants";
import {
  COMPTON_WAVELENGTH,
  comptonShift,
  scatteredWavelength,
} from "@/lib/physics/relativity/compton";

export { COMPTON_WAVELENGTH, comptonShift, scatteredWavelength };

/** Electron rest energy m_e c², J. */
export const ELECTRON_REST_ENERGY = ELECTRON_MASS * SPEED_OF_LIGHT * SPEED_OF_LIGHT;

/**
 * Mass of a carbon-12 atom, exactly 12 u = 1.9926 × 10⁻²⁶ kg. Used to show
 * that the shift for scattering off a whole atom is about 10⁻⁴ pm.
 */
export const CARBON_ATOM_MASS = 12 * ATOMIC_MASS_UNIT;

/** Mo Kα, the line Compton scattered off graphite in 1922–23: 71.1 pm (Kα₁ 70.93, Kα₂ 71.36). */
export const MO_K_ALPHA = 71.1e-12;

/** Momentum of a photon of wavelength λ: p = h/λ (kg·m/s). */
export function photonMomentum(lambda: number): number {
  return PLANCK_CONSTANT / lambda;
}

/** Energy of a photon of wavelength λ: E = hc/λ (J). */
export function photonEnergy(lambda: number): number {
  return (PLANCK_CONSTANT * SPEED_OF_LIGHT) / lambda;
}

/** Wavelength of a photon of energy E (J): λ = hc/E (m). */
export function wavelengthFromEnergy(energy: number): number {
  return (PLANCK_CONSTANT * SPEED_OF_LIGHT) / energy;
}

/**
 * Shift for scattering off a free target of mass M at rest:
 * Δλ = (h / Mc)(1 − cos θ). With M = m_e this is the Compton shift; with a
 * whole atom it is thousands of times smaller.
 */
export function comptonShiftForMass(theta: number, mass: number): number {
  return (PLANCK_CONSTANT / (mass * SPEED_OF_LIGHT)) * (1 - Math.cos(theta));
}

/** Fractional shift Δλ/λ. The shift itself does not depend on λ; this does. */
export function fractionalShift(lambda: number, theta: number): number {
  return comptonShift(theta) / lambda;
}

/** Kinetic energy given to the electron: K = hc/λ − hc/λ′ (J). */
export function recoilKineticEnergy(lambda: number, theta: number): number {
  return photonEnergy(lambda) - photonEnergy(scatteredWavelength(lambda, theta));
}

/**
 * Recoil angle φ of the electron below the incident axis (radians, 0 … π/2),
 * from the closed form cot φ = (1 + E/m_ec²) tan(θ/2). At θ = 0 the electron
 * barely moves and φ → π/2; at θ = π it goes straight ahead, φ = 0.
 */
export function electronRecoilAngle(lambda: number, theta: number): number {
  const eps = photonEnergy(lambda) / ELECTRON_REST_ENERGY;
  const t = Math.tan(theta / 2);
  // atan2 keeps θ = 0 (t = 0 → φ = π/2) and θ = π (t → ∞ → φ = 0) finite.
  return Math.atan2(1, (1 + eps) * t);
}

/** Largest kinetic energy a photon of energy E can give a free electron (θ = π): the Compton edge. */
export function comptonEdge(energy: number): number {
  const eps = energy / ELECTRON_REST_ENERGY;
  return (energy * 2 * eps) / (1 + 2 * eps);
}

/** Energy of a photon of energy E after scattering through θ: E′ = E / (1 + (E/m_ec²)(1 − cos θ)). */
export function scatteredEnergy(energy: number, theta: number): number {
  const eps = energy / ELECTRON_REST_ENERGY;
  return energy / (1 + eps * (1 - Math.cos(theta)));
}

export interface Vec2 {
  x: number;
  y: number;
}

export interface ComptonEvent {
  /** Wavelengths (m). */
  lambdaIn: number;
  lambdaOut: number;
  shift: number;
  /** Momentum vectors (kg·m/s); incident photon along +x. */
  pIn: Vec2;
  pOut: Vec2;
  pElectron: Vec2;
  /** |p_e| (kg·m/s). */
  electronMomentum: number;
  /** Photon energies and electron kinetic energy (J). */
  energyIn: number;
  energyOut: number;
  kinetic: number;
  /** Electron recoil angle below the axis (rad). */
  recoilAngle: number;
}

/**
 * One collision, complete: the momentum triangle p_in = p_out + p_e and the
 * energies. The electron's momentum is taken from the triangle, so momentum
 * balances exactly; its energy then satisfies E² = (pc)² + (m_ec²)² because
 * λ′ comes from the Compton formula (checked in the tests).
 */
export function comptonEvent(lambdaIn: number, theta: number): ComptonEvent {
  const lambdaOut = scatteredWavelength(lambdaIn, theta);
  const p = photonMomentum(lambdaIn);
  const pPrime = photonMomentum(lambdaOut);
  const pIn = { x: p, y: 0 };
  const pOut = { x: pPrime * Math.cos(theta), y: pPrime * Math.sin(theta) };
  const pElectron = { x: pIn.x - pOut.x, y: pIn.y - pOut.y };
  const energyIn = photonEnergy(lambdaIn);
  const energyOut = photonEnergy(lambdaOut);
  return {
    lambdaIn,
    lambdaOut,
    shift: lambdaOut - lambdaIn,
    pIn,
    pOut,
    pElectron,
    electronMomentum: Math.hypot(pElectron.x, pElectron.y),
    energyIn,
    energyOut,
    kinetic: energyIn - energyOut,
    recoilAngle: Math.atan2(-pElectron.y, pElectron.x),
  };
}

/**
 * Schematic spectrum a crystal spectrometer records at angle θ when a single
 * line λ₀ scatters off a light element: an unshifted peak at λ₀ (photons that
 * scatter off tightly bound electrons, so the whole atom takes the recoil)
 * and a shifted peak at λ₀ + λ_C(1 − cos θ) (nearly free outer electrons).
 *
 * Peak *positions* are exact. Widths and the share between the two peaks are
 * schematic: the shifted peak is drawn broader (the electrons' own motion
 * smears it, the Compton profile) and takes a larger share at larger angles,
 * as in Compton's graphite spectra.
 */
export interface SpectrumPeaks {
  unshiftedCentre: number;
  shiftedCentre: number;
  unshiftedHeight: number;
  shiftedHeight: number;
  unshiftedWidth: number;
  shiftedWidth: number;
}

export function comptonSpectrumPeaks(lambda0: number, theta: number): SpectrumPeaks {
  const share = 0.35 + 0.35 * ((1 - Math.cos(theta)) / 2); // 0.35 at 0°, 0.70 at 180°
  const baseWidth = 0.35e-12;
  return {
    unshiftedCentre: lambda0,
    shiftedCentre: scatteredWavelength(lambda0, theta),
    unshiftedHeight: 1 - share,
    shiftedHeight: share * 0.75,
    unshiftedWidth: baseWidth,
    // Broader with angle: Doppler smearing grows with momentum transfer.
    shiftedWidth: baseWidth * (1.3 + 0.9 * Math.sin(theta / 2)),
  };
}

/** Intensity (arbitrary units) of the schematic spectrum at wavelength λ. */
export function comptonSpectrumIntensity(lambda: number, peaks: SpectrumPeaks): number {
  const g = (c: number, w: number) => Math.exp(-0.5 * ((lambda - c) / w) ** 2);
  return (
    peaks.unshiftedHeight * g(peaks.unshiftedCentre, peaks.unshiftedWidth) +
    peaks.shiftedHeight * g(peaks.shiftedCentre, peaks.shiftedWidth)
  );
}
