/**
 * Emission lines of the spectrometer's lamps.
 *
 * Source: NIST Atomic Spectra Database, version 5 (A. Kramida, Yu. Ralchenko,
 * J. Reader and NIST ASD Team), lines query for H I, He I, Hg I and Na I,
 * retrieved 2026-12-19 (https://physics.nist.gov/asd). Cross-checked against
 * the NIST Handbook of Basic Atomic Spectroscopic Data, "Strong lines" tables
 * (J. E. Sansonetti & W. C. Martin, J. Phys. Chem. Ref. Data 34, 1559 (2005)).
 *
 * - Wavelengths are the observed wavelengths in standard air, nm (ASD gives
 *   air wavelengths from 200 nm to 2 µm), as charter §3 asks.
 * - Fine-structure multiplets that no classroom spectrometer separates (the
 *   hydrogen Balmer lines, helium 388.9, 447.1, 587.6 and 706.5 nm) are one
 *   entry at the wavelength ASD gives for the observed blend. The sodium D
 *   doublet is two entries because a good grating does separate it.
 * - `intensity` is ASD's relative intensity. ASD warns that these numbers come
 *   from different light sources and are only comparable within one spectrum,
 *   roughly; the playground says "relative intensities approximate".
 * - `lower` / `upper` are the levels as ASD lists them (configuration and
 *   term); for hydrogen they are the principal quantum numbers.
 */

export const LAMP_IDS = ["h", "he", "hg", "na"] as const;
export type LampId = (typeof LAMP_IDS)[number];

export interface SpectralLine {
  /** Observed wavelength in standard air, nm. */
  nm: number;
  /** NIST ASD relative intensity (only comparable within one lamp). */
  intensity: number;
  /** Lower level, as ASD writes it. */
  lower: string;
  /** Upper level, as ASD writes it. */
  upper: string;
  /** Hydrogen only: principal quantum numbers of the transition. */
  n?: { upper: number; lower: number };
  /** Conventional name, if the line has one (Hα, D₂, …). */
  name?: string;
}

export interface Lamp {
  id: LampId;
  symbol: string;
  /** Spectrum the lines belong to, in spectroscopic notation. */
  spectrum: string;
  lines: readonly SpectralLine[];
}

const h = (nm: number, intensity: number, upper: number, lower: number, name?: string): SpectralLine => ({
  nm,
  intensity,
  lower: `n = ${lower}`,
  upper: `n = ${upper}`,
  n: { upper, lower },
  name,
});

/**
 * H I: the Balmer series to n = 9 and the Paschen lines below 1000 nm
 * (n = 8 … 12 → 3). For those Paschen lines ASD's observed wavelengths are
 * old blended measurements, up to 0.07 nm off, so the Ritz wavelengths (from
 * the level energies) are used instead; their intensities, some in
 * parentheses in ASD (blends, estimates), are used as given.
 */
const HYDROGEN: readonly SpectralLine[] = [
  h(383.5397, 30000, 9, 2, "H9"),
  h(388.9064, 70000, 8, 2, "H8"),
  h(397.0075, 30000, 7, 2, "Hε"),
  h(410.1734, 70000, 6, 2, "Hδ"),
  h(434.0472, 90000, 5, 2, "Hγ"),
  h(486.135, 180000, 4, 2, "Hβ"),
  h(656.279, 500000, 3, 2, "Hα"),
  h(875.0472, 2200, 12, 3),
  h(886.2783, 3600, 11, 3),
  h(901.491, 4800, 10, 3),
  h(922.9014, 6500, 9, 3),
  h(954.5969, 9000, 8, 3),
];

/** He I: the strong singlet and triplet lines between 380 and 730 nm. */
const HELIUM: readonly SpectralLine[] = [
  { nm: 388.8648, intensity: 500, lower: "1s2s ³S₁", upper: "1s3p ³P°" },
  { nm: 402.61914, intensity: 50, lower: "1s2p ³P°", upper: "1s5d ³D" },
  { nm: 447.14802, intensity: 200, lower: "1s2p ³P°", upper: "1s4d ³D" },
  { nm: 471.31457, intensity: 30, lower: "1s2p ³P°", upper: "1s4s ³S₁" },
  { nm: 492.19313, intensity: 20, lower: "1s2p ¹P°₁", upper: "1s4d ¹D₂" },
  { nm: 501.56783, intensity: 100, lower: "1s2s ¹S₀", upper: "1s3p ¹P°₁" },
  { nm: 587.5621, intensity: 500, lower: "1s2p ³P°", upper: "1s3d ³D", name: "D₃" },
  { nm: 667.8151, intensity: 100, lower: "1s2p ¹P°₁", upper: "1s3d ¹D₂" },
  { nm: 706.519, intensity: 200, lower: "1s2p ³P°", upper: "1s3s ³S₁" },
  { nm: 728.1349, intensity: 50, lower: "1s2p ¹P°₁", upper: "1s3s ¹S₀" },
];

/**
 * Hg I: the lines of a mercury lamp, with the 253.65 nm resonance line
 * (6s² ¹S₀ – 6s6p ³P₁, the level the Franck–Hertz electrons excite).
 */
const MERCURY: readonly SpectralLine[] = [
  { nm: 253.6521, intensity: 900000, lower: "6s² ¹S₀", upper: "6s6p ³P°₁" },
  { nm: 296.7283, intensity: 3000, lower: "6s6p ³P°₀", upper: "6s6d ³D₁" },
  { nm: 365.0158, intensity: 9000, lower: "6s6p ³P°₂", upper: "6s6d ³D₃" },
  { nm: 404.6565, intensity: 12000, lower: "6s6p ³P°₀", upper: "6s7s ³S₁" },
  { nm: 435.8335, intensity: 12000, lower: "6s6p ³P°₁", upper: "6s7s ³S₁" },
  { nm: 546.075, intensity: 6000, lower: "6s6p ³P°₂", upper: "6s7s ³S₁" },
  { nm: 576.961, intensity: 1000, lower: "6s6p ¹P°₁", upper: "6s6d ³D₂" },
  { nm: 579.067, intensity: 900, lower: "6s6p ¹P°₁", upper: "6s6d ¹D₂" },
];

/** Na I: the D doublet and the weaker lines a sodium lamp shows. */
const SODIUM: readonly SpectralLine[] = [
  { nm: 330.2369, intensity: 19, lower: "3s ²S₁/₂", upper: "4p ²P°₃/₂" },
  { nm: 330.2979, intensity: 18, lower: "3s ²S₁/₂", upper: "4p ²P°₁/₂" },
  { nm: 498.28134, intensity: 2, lower: "3p ²P°₃/₂", upper: "5d ²D₅/₂" },
  { nm: 568.26333, intensity: 5, lower: "3p ²P°₁/₂", upper: "4d ²D₃/₂" },
  { nm: 568.82046, intensity: 9, lower: "3p ²P°₃/₂", upper: "4d ²D₅/₂" },
  { nm: 588.995095, intensity: 80000, lower: "3s ²S₁/₂", upper: "3p ²P°₃/₂", name: "D₂" },
  { nm: 589.592424, intensity: 40000, lower: "3s ²S₁/₂", upper: "3p ²P°₁/₂", name: "D₁" },
  { nm: 616.0747, intensity: 2, lower: "3p ²P°₃/₂", upper: "5s ²S₁/₂" },
  { nm: 818.32556, intensity: 5, lower: "3p ²P°₁/₂", upper: "3d ²D₃/₂" },
  { nm: 819.48237, intensity: 9, lower: "3p ²P°₃/₂", upper: "3d ²D₅/₂" },
];

export const LAMPS: Record<LampId, Lamp> = {
  h: { id: "h", symbol: "H", spectrum: "H I", lines: HYDROGEN },
  he: { id: "he", symbol: "He", spectrum: "He I", lines: HELIUM },
  hg: { id: "hg", symbol: "Hg", spectrum: "Hg I", lines: MERCURY },
  na: { id: "na", symbol: "Na", spectrum: "Na I", lines: SODIUM },
};

/**
 * Index of the brightest line of a lamp, or of the brightest inside
 * `range` (nm) when one is given and holds any line.
 */
export function strongestLineIndex(lamp: LampId, range?: readonly [number, number]): number {
  const lines = LAMPS[lamp].lines;
  const inside = (i: number) => !range || (lines[i].nm >= range[0] && lines[i].nm <= range[1]);
  let best = -1;
  for (let i = 0; i < lines.length; i++) {
    if (inside(i) && (best < 0 || lines[i].intensity > lines[best].intensity)) best = i;
  }
  return best >= 0 ? best : strongestLineIndex(lamp);
}
