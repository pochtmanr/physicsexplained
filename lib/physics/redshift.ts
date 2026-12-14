/**
 * Redshift in pictures: a spectrum whose lines slide together, crests sent
 * out by a moving source, and what a redshift says about the universe when
 * the light left. Wavelengths in nm, in vacuum.
 */
import {
  CONCORDANCE,
  ageAtRedshiftGyr,
  lookbackTimeGyr,
} from "@/lib/physics/relativity/hubble-and-cosmological-redshift";

/** Edges of the visible band, nm. */
export const VISIBLE: readonly [number, number] = [380, 750];

export type LineKey = "lya" | "ca" | "hb" | "mg" | "ha";

export interface SpectralLine {
  key: LineKey;
  symbol: string;
  /** Rest wavelength in vacuum, nm. For calcium, the middle of the pair. */
  rest: number;
  /** Centres actually drawn, nm. */
  centres: readonly number[];
  /** Height above the continuum; negative for a dark line. */
  strength: number;
}

/** Vacuum wavelengths from the line table of the Sloan Digital Sky Survey (Lyα: 121.57). */
export const LINES: readonly SpectralLine[] = [
  { key: "lya", symbol: "Lyα", rest: 121.57, centres: [121.57], strength: 0.5 },
  { key: "ca", symbol: "Ca", rest: 395.22, centres: [393.48, 396.96], strength: -0.17 },
  { key: "hb", symbol: "Hβ", rest: 486.27, centres: [486.27], strength: 0.2 },
  { key: "mg", symbol: "Mg", rest: 517.67, centres: [517.67], strength: -0.24 },
  { key: "ha", symbol: "Hα", rest: 656.46, centres: [656.46], strength: 0.45 },
];

/** Received wavelength for light sent at `rest`, z the redshift. */
export function shifted(rest: number, z: number): number {
  return rest * (1 + z);
}

/** Redshift from one line: (received − sent) / sent. */
export function redshiftOf(received: number, rest: number): number {
  return received / rest - 1;
}

/** Share of the present size that the universe had when the light left. */
export function sizeThen(z: number): number {
  return 1 / (1 + z);
}

/** Width of a drawn line, in natural log of wavelength. Wider than real ones. */
const LINE_WIDTH = 0.011;

/**
 * A simplified galaxy spectrum at rest, brightness between 0 and 1: a smooth
 * glow of stars that drops just below 400 nm, with five lines on it.
 */
export function modelFlux(rest: number): number {
  const u = Math.log(rest / 385);
  const glow = 0.24 + 0.28 / (1 + Math.exp(-u / 0.02)) - 0.05 * Math.max(0, u);
  let flux = glow;
  for (const line of LINES) {
    for (const c of line.centres) {
      const d = Math.log(rest / c) / LINE_WIDTH;
      flux += line.strength * Math.exp((-d * d) / 2);
    }
  }
  return Math.min(1, Math.max(0.02, flux));
}

/**
 * Received over sent wavelength for a source with speed β = v/c along the
 * line of sight, positive when it moves away (special relativity).
 */
export function dopplerStretch(beta: number): number {
  return Math.sqrt((1 + beta) / (1 - beta));
}

export interface Crest {
  /** Centre of the circle along the line of sight, from the source now. */
  centre: number;
  radius: number;
}

/**
 * Crests around a moving source, in units of the rest wavelength, in the
 * observer's frame. The observer is on the +x side, so a receding source
 * moves to −x and leaves its older circles centred on its +x side. `phase`
 * (0 to 1) is the part of a period since the newest crest. The source's clock
 * runs slow, so crests leave every γ periods.
 */
export function crests(beta: number, phase: number, maxRadius: number): Crest[] {
  const gamma = 1 / Math.sqrt(1 - beta * beta);
  const list: Crest[] = [];
  for (let k = 0; ; k++) {
    const radius = (k + phase) * gamma;
    if (radius > maxRadius) return list;
    list.push({ centre: beta * radius, radius });
  }
}

/** Light-travel time to redshift z (up to about 20), billions of years, flat ΛCDM of Planck 2018. */
export function travelTime(z: number): number {
  return lookbackTimeGyr(z, CONCORDANCE, 800);
}

/** Age of the universe when the light left, billions of years, same model. */
export function ageThen(z: number): number {
  return ageAtRedshiftGyr(z, CONCORDANCE);
}
