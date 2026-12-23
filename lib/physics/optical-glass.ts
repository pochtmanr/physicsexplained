/**
 * Optical glasses: the index at every wavelength from the maker's Sellmeier
 * coefficients, the Abbe number that follows, and what it means for a lens
 * and for a two-glass (achromatic) lens.
 *
 *   n²(λ) − 1 = Σ Bᵢ λ² / (λ² − Cᵢ)          λ in µm, Cᵢ in µm²
 *   V_d = (n_d − 1) / (n_F − n_C)
 *
 * Coefficients: SCHOTT Zemax catalogue 2017-01-20b, as kept (CC0) at
 * refractiveindex.info; calcium fluoride from Malitson 1963. The indices are
 * relative to air at 20 °C (24 °C for CaF₂).
 */

import { abbeNumber } from "@/lib/physics/electromagnetism/optical-dispersion";

/** The three spectral lines of the Abbe number, µm (SCHOTT TIE-29, table 1). */
export const LINE_UM = { F: 0.4861327, d: 0.5875618, C: 0.6562725 } as const;

export type GlassFamily = "crystal" | "crown" | "flint";

export interface OpticalGlass {
  name: string;
  family: GlassFamily;
  B: readonly [number, number, number];
  C: readonly [number, number, number];
}

/** From the weakest dispersion to the strongest. */
export const GLASSES = [
  { name: "CaF₂", family: "crystal", B: [0.5675888, 0.4710914, 3.8484723], C: [0.050263605 ** 2, 0.1003909 ** 2, 34.64904 ** 2] },
  { name: "N-FK51A", family: "crown", B: [0.971247817, 0.216901417, 0.904651666], C: [0.00472301995, 0.0153575612, 168.68133] },
  { name: "N-BK7", family: "crown", B: [1.03961212, 0.231792344, 1.01046945], C: [0.00600069867, 0.0200179144, 103.560653] },
  { name: "N-SK16", family: "crown", B: [1.34317774, 0.241144399, 0.994317969], C: [0.00704687339, 0.0229005, 92.7508526] },
  { name: "N-LAK34", family: "crown", B: [1.26661442, 0.665919318, 1.1249612], C: [0.00589278062, 0.0197509041, 78.8894174] },
  { name: "N-F2", family: "flint", B: [1.39757037, 0.159201403, 1.2686543], C: [0.00995906143, 0.0546931752, 119.248346] },
  { name: "N-LASF9", family: "flint", B: [2.00029547, 0.298926886, 1.80691843], C: [0.0121426017, 0.0538736236, 156.530829] },
  { name: "N-SF11", family: "flint", B: [1.73759695, 0.313747346, 1.89878101], C: [0.013188707, 0.0623068142, 155.23629] },
  { name: "N-SF57", family: "flint", B: [1.87543831, 0.37375749, 2.30001797], C: [0.0141749518, 0.0640509927, 177.389795] },
] as const satisfies readonly OpticalGlass[];

export type GlassName = (typeof GLASSES)[number]["name"];

export function glass(name: GlassName): OpticalGlass {
  return GLASSES.find((g) => g.name === name)!;
}

/**
 * [n_d, V_d] of the other standard glasses in the same catalogue (one entry
 * where several nearly coincide): the cloud behind the named glasses in the Abbe diagram.
 */
export const CATALOGUE: readonly (readonly [number, number])[] = [
  [1.456, 90.9], [1.497, 81.6], [1.529, 77.0], [1.487, 70.5], [1.498, 67.0], [1.552, 63.5], [1.618, 63.4],
  [1.589, 61.3], [1.508, 61.2], [1.564, 60.8], [1.603, 60.6], [1.511, 60.4], [1.64, 60.1], [1.54, 59.7],
  [1.587, 59.6], [1.522, 59.5], [1.613, 58.6], [1.652, 58.5], [1.61, 57.9], [1.573, 57.5], [1.607, 56.7],
  [1.501, 56.4], [1.569, 56.0], [1.651, 55.9], [1.697, 55.4], [1.678, 55.2], [1.691, 54.7], [1.558, 54.0],
  [1.58, 53.9], [1.713, 53.8], [1.547, 53.6], [1.622, 53.3], [1.693, 53.2], [1.755, 52.3], [1.523, 51.5],
  [1.658, 50.9], [1.72, 50.6], [1.618, 49.8], [1.773, 49.6], [1.743, 49.4], [1.788, 47.5], [1.67, 47.1],
  [1.609, 46.6], [1.804, 46.5], [1.548, 45.8], [1.755, 45.7], [1.652, 45.0], [1.744, 44.9], [1.613, 44.5],
  [1.786, 44.1], [1.606, 43.7], [1.835, 43.1], [1.638, 42.4], [1.581, 40.9], [1.81, 40.9], [1.883, 40.8],
  [1.806, 40.6], [1.654, 39.7], [1.704, 39.4], [1.603, 38.0], [1.834, 37.3], [1.664, 36.0], [1.75, 35.0],
  [1.801, 35.0], [1.72, 34.7], [1.648, 33.8], [1.673, 32.3], [1.904, 31.3], [1.689, 31.3], [1.699, 30.2],
  [1.717, 29.6], [1.723, 29.2], [2.022, 29.1], [1.728, 28.5], [1.755, 27.4], [1.762, 26.5], [1.785, 26.1],
  [1.805, 25.4], [2.005, 21.0], [1.923, 20.9],
];

/** Refractive index at `um` micrometres. */
export function sellmeierIndex(g: OpticalGlass, um: number): number {
  const l2 = um * um;
  let sum = 1;
  for (let i = 0; i < 3; i++) sum += (g.B[i] * l2) / (l2 - g.C[i]);
  return Math.sqrt(sum);
}

export interface GlassNumbers {
  nF: number;
  nd: number;
  nC: number;
  /** n_F − n_C, the principal dispersion. */
  spread: number;
  /** The Abbe number V_d. */
  abbe: number;
}

export function glassNumbers(g: OpticalGlass): GlassNumbers {
  const nF = sellmeierIndex(g, LINE_UM.F);
  const nd = sellmeierIndex(g, LINE_UM.d);
  const nC = sellmeierIndex(g, LINE_UM.C);
  return { nF, nd, nC, spread: nF - nC, abbe: abbeNumber(nd, nF, nC) };
}

/**
 * The powers of the two thin lenses of a doublet of total power 1.
 * `correction` 0 is the crown lens alone; 1 cancels the F–C colour error:
 * φ₁ = V₁/(V₁ − V₂), φ₂ = −V₂/(V₁ − V₂).
 */
export function doubletPowers(
  crown: OpticalGlass,
  flint: OpticalGlass,
  correction: number,
): { crown: number; flint: number } {
  const v1 = glassNumbers(crown).abbe;
  const v2 = glassNumbers(flint).abbe;
  const p2 = correction === 0 ? 0 : (-correction * v2) / (v1 - v2);
  return { crown: 1 - p2, flint: p2 };
}

/**
 * How far the focus at `um` lies from the focus at the d line, in the unit of
 * `focalLength`. Negative means nearer to the lens. Thin lenses in contact:
 * each power scales with n(λ) − 1.
 */
export function focalShift(
  crown: OpticalGlass,
  flint: OpticalGlass,
  correction: number,
  um: number,
  focalLength: number,
): number {
  const p = doubletPowers(crown, flint, correction);
  const share = (g: OpticalGlass) =>
    (sellmeierIndex(g, um) - 1) / (sellmeierIndex(g, LINE_UM.d) - 1);
  return focalLength / (p.crown * share(crown) + p.flint * share(flint)) - focalLength;
}

/** Longest minus shortest focal length between the F and C lines. */
export function colourSpread(
  crown: OpticalGlass,
  flint: OpticalGlass,
  correction: number,
  focalLength: number,
): number {
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i <= 60; i++) {
    const um = LINE_UM.F + (i / 60) * (LINE_UM.C - LINE_UM.F);
    const s = focalShift(crown, flint, correction, um, focalLength);
    lo = Math.min(lo, s);
    hi = Math.max(hi, s);
  }
  return hi - lo;
}

/**
 * Curvatures (1/radius, positive bulging towards the incoming light) of the
 * three surfaces of a cemented doublet whose crown lens is equally curved on
 * both sides. The last one belongs to the flint lens.
 */
export function doubletCurvatures(
  crown: OpticalGlass,
  flint: OpticalGlass,
  correction: number,
  focalLength: number,
): [number, number, number] {
  const p = doubletPowers(crown, flint, correction);
  const c1 = p.crown / focalLength / (2 * (glassNumbers(crown).nd - 1));
  const c3 = -c1 - p.flint / focalLength / (glassNumbers(flint).nd - 1);
  return [c1, -c1, c3];
}
