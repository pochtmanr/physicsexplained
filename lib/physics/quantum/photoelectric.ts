/**
 * The photoelectric effect: Einstein's 1905 light-quantum relation and the
 * numbers a phototube shows.
 *
 *   E = hν = hc/λ                photon energy
 *   K_max = hν − φ               Einstein's photoelectric equation (modern form)
 *   e·V_s = K_max                stopping voltage
 *   ν₀ = φ/h,  λ₀ = hc/φ         threshold
 *
 * Energies are in electronvolts unless a name says J. Wavelengths in nm,
 * frequencies in Hz. Constants come from `lib/physics/constants.ts` only
 * (docs/quantum/charter.md §3).
 */
import {
  ELECTRON_MASS,
  ELECTRON_VOLT,
  ELEMENTARY_CHARGE,
  HC_EV_NM,
  PLANCK_CONSTANT,
  SPEED_OF_LIGHT,
} from "@/lib/physics/constants";

/** A cathode metal and its work function. */
export interface PhotoMetal {
  /** Stable id, also the key of its name in the scene strings. */
  id: "cs" | "na" | "zn" | "cu";
  symbol: string;
  /** Work function φ in eV. */
  workFunctionEv: number;
}

/**
 * Work functions of clean polycrystalline surfaces, CRC Handbook of Chemistry
 * and Physics, "Electron Work Function of the Elements" (values from
 * H. B. Michaelson, J. Appl. Phys. 48, 4729 (1977)). A measured φ depends on
 * the crystal face, contamination and oxide layers, by tenths of an eV.
 */
export const PHOTO_METALS: readonly PhotoMetal[] = [
  { id: "cs", symbol: "Cs", workFunctionEv: 2.14 },
  { id: "na", symbol: "Na", workFunctionEv: 2.75 },
  { id: "zn", symbol: "Zn", workFunctionEv: 3.63 },
  { id: "cu", symbol: "Cu", workFunctionEv: 4.65 },
];

export function getPhotoMetal(id: PhotoMetal["id"]): PhotoMetal {
  const metal = PHOTO_METALS.find((m) => m.id === id);
  if (!metal) throw new Error(`unknown metal: ${id}`);
  return metal;
}

/** h/e in V·s (≈ 4.1357 × 10⁻¹⁵): the slope of every V_s(ν) line. */
export const H_OVER_E = PLANCK_CONSTANT / ELEMENTARY_CHARGE;

/** Photon energy in eV from a wavelength in nm: E = hc/λ. */
export function photonEnergyEvFromWavelength(lambdaNm: number): number {
  return HC_EV_NM / lambdaNm;
}

/** Photon energy in J from a frequency in Hz: E = hν. */
export function photonEnergyJFromFrequency(nuHz: number): number {
  return PLANCK_CONSTANT * nuHz;
}

/** Photon energy in eV from a frequency in Hz. */
export function photonEnergyEvFromFrequency(nuHz: number): number {
  return photonEnergyJFromFrequency(nuHz) / ELECTRON_VOLT;
}

/** Frequency (Hz) of light of wavelength λ (nm) in vacuum: ν = c/λ. */
export function frequencyFromWavelength(lambdaNm: number): number {
  return SPEED_OF_LIGHT / (lambdaNm * 1e-9);
}

/** Wavelength (nm) of light of frequency ν (Hz) in vacuum. */
export function wavelengthFromFrequency(nuHz: number): number {
  return (SPEED_OF_LIGHT / nuHz) * 1e9;
}

/**
 * Largest kinetic energy (eV) of an electron freed by a photon of energy
 * `photonEv` from a metal with work function `phiEv`: K_max = hν − φ.
 * Below threshold no electron leaves, so the result is 0, never negative.
 */
export function maxKineticEnergyEv(photonEv: number, phiEv: number): number {
  return Math.max(0, photonEv - phiEv);
}

/** True when a photon of this energy can free an electron from the metal. */
export function isAboveThreshold(photonEv: number, phiEv: number): boolean {
  return photonEv > phiEv;
}

/**
 * Stopping voltage (V) that turns back the fastest electrons: e·V_s = K_max.
 * With K_max in eV, V_s in volts is the same number.
 */
export function stoppingVoltage(photonEv: number, phiEv: number): number {
  return maxKineticEnergyEv(photonEv, phiEv);
}

/** Stopping voltage (V) as a function of frequency (Hz): V_s = (h/e)ν − φ/e. */
export function stoppingVoltageAtFrequency(nuHz: number, phiEv: number): number {
  return Math.max(0, H_OVER_E * nuHz - phiEv);
}

/** Threshold frequency (Hz): ν₀ = φ/h. */
export function thresholdFrequency(phiEv: number): number {
  return (phiEv * ELECTRON_VOLT) / PLANCK_CONSTANT;
}

/** Threshold (longest) wavelength in nm: λ₀ = hc/φ. */
export function thresholdWavelength(phiEv: number): number {
  return HC_EV_NM / phiEv;
}

/** Photons per second in a beam of power P (W) at wavelength λ (nm): N = P/(hc/λ). */
export function photonRate(powerW: number, lambdaNm: number): number {
  return powerW / (photonEnergyEvFromWavelength(lambdaNm) * ELECTRON_VOLT);
}

/**
 * Photocurrent (A) when a fraction `quantumEfficiency` of the photons in a
 * beam of power P (W) at λ (nm) each free one electron that is collected:
 * I = η·e·N.
 */
export function saturationPhotocurrent(
  powerW: number,
  lambdaNm: number,
  quantumEfficiency: number,
): number {
  return quantumEfficiency * ELEMENTARY_CHARGE * photonRate(powerW, lambdaNm);
}

/** Non-relativistic speed (m/s) of an electron with kinetic energy K (eV): v = √(2K/m). */
export function electronSpeed(kineticEv: number): number {
  return Math.sqrt((2 * Math.max(0, kineticEv) * ELECTRON_VOLT) / ELECTRON_MASS);
}

/**
 * Planck constant and work function from two stopping-voltage measurements
 * (λ in nm, V_s in V), the way Millikan's lines are read: the slope of V_s(ν)
 * is h/e and its intercept −φ/e.
 */
export function fitTwoPoints(
  a: { lambdaNm: number; stoppingV: number },
  b: { lambdaNm: number; stoppingV: number },
): { h: number; phiEv: number } {
  const nuA = frequencyFromWavelength(a.lambdaNm);
  const nuB = frequencyFromWavelength(b.lambdaNm);
  const h = (ELEMENTARY_CHARGE * (a.stoppingV - b.stoppingV)) / (nuA - nuB);
  const phiEv = (h * nuA) / ELECTRON_VOLT - a.stoppingV;
  return { h, phiEv };
}

/**
 * Voltage scale (V) over which the schematic I–V curve rises from its cutoff
 * to saturation. Not a property of any real tube: real curves depend on the
 * electrode geometry and the spread of electron energies.
 */
export const IV_RISE_VOLTS = 1.2;

/**
 * Schematic photocurrent, as a fraction of saturation, at collector voltage
 * V (positive accelerates electrons to the collector, negative retards them).
 *
 * Exact parts: the current is zero for V ≤ −V_s, and it levels off at the
 * saturation value, which is proportional to the photon rate. The shape in
 * between, 1 − exp(−((V + V_s)/V_rise)²), is a smooth stand-in.
 */
export function photocurrentFraction(collectorV: number, stoppingV: number): number {
  const x = collectorV + stoppingV;
  if (x <= 0) return 0;
  return 1 - Math.exp(-((x / IV_RISE_VOLTS) ** 2));
}

/**
 * Fraction of emitted electrons that reach a parallel-plate collector at
 * voltage V when their kinetic energies are spread evenly between 0 and
 * K_max and they all leave normal to the cathode (the model FIG.02a animates).
 * Every electron arrives for V ≥ 0; against a retarding voltage only those
 * with K > e|V| do, so the fraction falls linearly to zero at V = −V_s.
 */
export function collectedFractionUniform(collectorV: number, kMaxEv: number): number {
  if (kMaxEv <= 0) return 0;
  if (collectorV >= 0) return 1;
  return Math.max(0, 1 + collectorV / kMaxEv);
}
