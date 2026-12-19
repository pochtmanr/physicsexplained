/**
 * The colour a black body appears to the eye, from its temperature.
 *
 * The Planck spectrum is weighted by the CIE 1931 2° colour-matching functions
 * x̄, ȳ, z̄ and summed over the visible range to give tristimulus values XYZ;
 * those are converted to sRGB (D65 white) and scaled so the brightest channel
 * is 1. Brightness is therefore normalised: the result is the hue and
 * saturation of the glow, not how bright it is (docs/quantum/charter.md §5.3).
 *
 * The colour-matching functions use the analytic multi-lobe fit of
 * C. Wyman, P.-P. Sloan and P. Shirley, "Simple Analytic Approximations to the
 * CIE XYZ Color Matching Functions", JCGT 2(2), 1–11 (2013).
 * Tested in tests/physics/quantum/blackbody-color.test.ts against the
 * Planckian locus (CIE illuminant A at 2856 K).
 */

import { planckLambda } from "./blackbody";

/** Piecewise Gaussian with different widths on the two sides of its centre. */
function lobe(lambdaNm: number, mu: number, s1: number, s2: number): number {
  const s = lambdaNm < mu ? s1 : s2;
  const d = (lambdaNm - mu) / s;
  return Math.exp(-0.5 * d * d);
}

/** CIE 1931 x̄(λ), Wyman–Sloan–Shirley fit. */
export function cieX(lambdaNm: number): number {
  return (
    1.056 * lobe(lambdaNm, 599.8, 37.9, 31.0) +
    0.362 * lobe(lambdaNm, 442.0, 16.0, 26.7) -
    0.065 * lobe(lambdaNm, 501.1, 20.4, 26.2)
  );
}

/** CIE 1931 ȳ(λ), the photopic luminosity function, Wyman–Sloan–Shirley fit. */
export function cieY(lambdaNm: number): number {
  return 0.821 * lobe(lambdaNm, 568.8, 46.9, 40.5) + 0.286 * lobe(lambdaNm, 530.9, 16.3, 31.1);
}

/** CIE 1931 z̄(λ), Wyman–Sloan–Shirley fit. */
export function cieZ(lambdaNm: number): number {
  return 1.217 * lobe(lambdaNm, 437.0, 11.8, 36.0) + 0.681 * lobe(lambdaNm, 459.0, 26.0, 13.8);
}

export interface XYZ {
  X: number;
  Y: number;
  Z: number;
}

/** Tristimulus values of a black body at T (arbitrary overall scale), 360–830 nm in 1 nm steps. */
export function blackbodyXYZ(T: number): XYZ {
  let X = 0;
  let Y = 0;
  let Z = 0;
  for (let nm = 360; nm <= 830; nm += 1) {
    const b = planckLambda(nm * 1e-9, T);
    X += b * cieX(nm);
    Y += b * cieY(nm);
    Z += b * cieZ(nm);
  }
  return { X, Y, Z };
}

/** CIE 1931 chromaticity (x, y) of a black body at T: a point on the Planckian locus. */
export function blackbodyChromaticity(T: number): { x: number; y: number } {
  const { X, Y, Z } = blackbodyXYZ(T);
  const s = X + Y + Z;
  if (!(s > 0)) return { x: 0, y: 0 };
  return { x: X / s, y: Y / s };
}

/** sRGB transfer function (IEC 61966-2-1), linear [0, 1] → encoded [0, 1]. */
function encodeSrgb(c: number): number {
  const v = Math.min(1, Math.max(0, c));
  return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
}

export interface Rgb8 {
  r: number;
  g: number;
  b: number;
}

/**
 * sRGB colour of a black body at T, brightest channel = 255.
 *
 * Colours outside the sRGB gamut (deep red below about 1500 K, where the
 * blue channel would be negative) are clipped to zero in that channel.
 */
export function blackbodyRgb(T: number): Rgb8 {
  const { X, Y, Z } = blackbodyXYZ(T);
  // XYZ → linear sRGB (D65), IEC 61966-2-1.
  let r = 3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z;
  let g = -0.969266 * X + 1.8760108 * Y + 0.041556 * Z;
  let b = 0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z;
  r = Math.max(0, r);
  g = Math.max(0, g);
  b = Math.max(0, b);
  const m = Math.max(r, g, b);
  if (!(m > 0)) return { r: 0, g: 0, b: 0 };
  return {
    r: Math.round(encodeSrgb(r / m) * 255),
    g: Math.round(encodeSrgb(g / m) * 255),
    b: Math.round(encodeSrgb(b / m) * 255),
  };
}

/** CSS `rgb(…)` string for the colour of a black body at T, optionally with alpha. */
export function blackbodyCss(T: number, alpha = 1): string {
  const { r, g, b } = blackbodyRgb(T);
  return alpha >= 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * The Draper point: the temperature at which nearly every solid begins to glow
 * a dim red in the dark (J. W. Draper, Phil. Mag. 30, 345 (1847)), K. Below
 * it the visible part of the glow is too faint to see.
 */
export const DRAPER_POINT_K = 798;
