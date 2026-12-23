/**
 * How fine a detail an electron microscope can show (dictionary figure for
 * `electron-microscope`). Built on `matter-waves.ts`; lengths in metres.
 *
 * Model: a transmission microscope whose magnetic lens has spherical
 * aberration Cₛ, used at the best defocus. Its point resolution is Scherzer's
 * d = 0.64 (Cₛ λ³)^¼ (M. A. O'Keefe, OSTI 836049, 2004). It gives 0.24, 0.20
 * and 0.17 nm for three uncorrected microscopes whose stated values are 0.24,
 * 0.20 and 0.18 nm (`MICROSCOPES`). Chromatic error, vibration and damage to
 * the sample are left out.
 */
import { electronWavelength } from "./matter-waves";

/** Prefactor for a thin sample at Scherzer's defocus; 0.64 to 0.7 is quoted. */
const SCHERZER_FACTOR = 0.64;

/** Smallest detail a lens with aberration `cs` shows with waves of `lambda`. */
export function scherzerResolution(lambda: number, cs: number): number {
  return SCHERZER_FACTOR * (cs * lambda ** 3) ** 0.25;
}

/** The same, for electrons accelerated through `volts`. */
export function microscopeResolution(volts: number, cs: number): number {
  return scherzerResolution(electronWavelength(volts), cs);
}

/** Abbe's limit λ/(2 NA). */
export function abbeLimit(lambda: number, numericalAperture: number): number {
  return lambda / (2 * numericalAperture);
}

/** Best ordinary light microscope: 550 nm light, oil lens of NA 1.4. */
export const LIGHT_LIMIT = abbeLimit(550e-9, 1.4);

/**
 * Stated resolutions of real microscopes. First three: EPFL course notes
 * (Alexander, "Cs-TEM vs Cs-STEM"), as is the corrected 0.07 nm; then Erni et
 * al., PRL 102, 096101 (2009), and Chen et al., Science 372, 826 (2021).
 */
export const MICROSCOPES = [
  { volts: 200e3, resolution: 2.4e-10, corrected: false, cs: 1.2e-3 },
  { volts: 300e3, resolution: 2.0e-10, corrected: false, cs: 1.2e-3 },
  { volts: 300e3, resolution: 1.8e-10, corrected: false, cs: 0.7e-3 },
  { volts: 300e3, resolution: 0.7e-10, corrected: true },
  { volts: 300e3, resolution: 0.47e-10, corrected: true },
  { volts: 300e3, resolution: 0.16e-10, corrected: true },
] as const;
