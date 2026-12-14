/**
 * Doppler shift of sound in still air, as a listener beside a straight road
 * hears it, and the pitch ratios behind the dictionary figures. SI units.
 *
 * The time that matters is the one at which the sound was sent: what is heard
 * at time t left the source earlier, when the source was somewhere else.
 */
import { C_SOUND_SI } from "./doppler";

export interface HeardSound {
  /** When the sound heard now left the source, s (0: source beside the listener). */
  sentAt: number;
  /** Where the source was then, along the road, m. */
  sentFrom: number;
  /** Time the sound was on its way, s. */
  delay: number;
  /** Frequency heard divided by the frequency sent. */
  ratio: number;
}

/**
 * Sound heard at time t from a source that drives along y = 0 at speed v < c
 * and passes a listener at distance `miss` at t = 0.
 *
 * `sentAt` solves t = s + √(miss² + v²s²)/c, taking the root before t. The
 * ratio is ds/dt: how much of the source's time passes per second of hearing.
 */
export function heardSound(t: number, v: number, miss: number, c = C_SOUND_SI): HeardSound {
  if (Math.abs(v) >= c) throw new Error("heardSound: |v| must be < c");
  if (!(miss > 0)) throw new Error("heardSound: miss must be > 0");
  const k = c * c - v * v;
  const sentAt = (c * c * t - Math.sqrt(c * c * v * v * t * t + miss * miss * k)) / k;
  const distance = Math.hypot(miss, v * sentAt);
  return {
    sentAt,
    sentFrom: v * sentAt,
    delay: distance / c,
    ratio: 1 / (1 + (v * v * sentAt) / (c * distance)),
  };
}

/**
 * Frequency ratio when the source moves at `m` times the wave speed, straight
 * towards a listener at rest (negative: straight away). Needs m < 1.
 */
export function sourceMovesRatio(m: number): number {
  if (m >= 1) throw new Error("sourceMovesRatio: m must be < 1");
  return 1 / (1 - m);
}

/** The same when the listener moves and the source is at rest in the air. */
export function listenerMovesRatio(m: number): number {
  return Math.max(0, 1 + m);
}

/** The same for light in empty space, where only the relative speed counts. */
export function lightRatio(m: number): number {
  if (Math.abs(m) >= 1) throw new Error("lightRatio: |m| must be < 1");
  return Math.sqrt((1 + m) / (1 - m));
}

/** A frequency ratio as a musical interval in semitones (12 to an octave). */
export function semitones(ratio: number): number {
  return 12 * Math.log2(ratio);
}

/**
 * Extent of the shock cone behind a source that has sent sound for a time
 * `age` at Mach m > 1, measured from the source: the point where the cone
 * touches the oldest wavefront. `back` is along the path, `side` across it.
 */
export function coneReach(m: number, age: number, c = 1): { back: number; side: number } {
  if (m <= 1) throw new Error("coneReach: m must be > 1");
  const length = c * age * Math.sqrt(m * m - 1);
  return { back: (length * Math.sqrt(m * m - 1)) / m, side: length / m };
}

/**
 * Change of frequency in an echo from something that moves at v towards the
 * sender, for v far below the wave speed c: the shift happens twice.
 */
export function echoShift(f: number, v: number, c: number): number {
  return (f * (c + v)) / (c - v) - f;
}
