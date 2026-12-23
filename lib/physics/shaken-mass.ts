import { steadyResponse } from "./driven-oscillator";

/**
 * A mass on a damped spring whose support is shaken: a seismometer. The
 * ground moves as y = sin θ, with θ = ωt. Everything is settled motion, and
 * lengths are measured in ground amplitudes. `ratio` is the frequency of the
 * ground divided by the natural frequency of the mass on its spring.
 */
export interface ShakenResponse {
  /** Amplitude of the mass as seen from the shaken frame: what the pen draws. */
  pen: number;
  /** How far the pen's motion runs behind the ground's, radians from 0 to π. */
  penLag: number;
  /** Amplitude of the mass itself, as seen by someone who is not shaken. */
  mass: number;
  /** How far the motion of the mass runs behind the ground's, radians. */
  massLag: number;
}

export function shakenResponse(ratio: number, q: number): ShakenResponse {
  // z'' + (ω₀/Q) z' + ω₀² z = −y'': a push that grows as the frequency squared.
  const { gain, lag } = steadyResponse(ratio, q);
  const pen = ratio * ratio * gain;
  // The mass moves by y + z.
  const inStep = 1 + pen * Math.cos(lag);
  const behind = pen * Math.sin(lag);
  return { pen, penLag: lag, mass: Math.hypot(inStep, behind), massLag: Math.atan2(behind, inStep) };
}

/** Positions at phase θ of the ground's cycle. `pen` is mass minus ground. */
export function shakenPosition(theta: number, ratio: number, q: number) {
  const { pen, penLag } = shakenResponse(ratio, q);
  const ground = Math.sin(theta);
  const relative = pen * Math.sin(theta - penLag);
  return { ground, pen: relative, mass: ground + relative };
}

/** An amplitude ratio in decibels. */
export function amplitudeToDecibels(ratio: number): number {
  return 20 * Math.log10(ratio);
}

/**
 * The frequency ratio above which the pen's amplitude stays within 3 dB (a
 * factor of √2) of the ground's.
 */
export function flatFrom(q: number): number {
  const b = 2 - 1 / (q * q);
  // Peak above √2: the flat range starts where the curve comes back down.
  // pen² = 2 gives u² − 2bu + 2 = 0, with u the ratio squared.
  if (b >= Math.SQRT2) return Math.sqrt(b + Math.sqrt(b * b - 2));
  // Otherwise it starts where the curve climbs through 1/√2: u² + bu − 1 = 0.
  return Math.sqrt((-b + Math.sqrt(b * b + 4)) / 2);
}
