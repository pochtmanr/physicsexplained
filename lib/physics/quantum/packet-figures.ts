/**
 * What the FIG.09 figures need on top of `wave-packet.ts`: the waves a packet
 * is built from, the two spreads measured from them, the crest the reader
 * follows, and the three bodies whose spreading is compared. SI units.
 */
import { ELECTRON_MASS, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { C60_MASS } from "@/lib/physics/quantum/matter-waves";
import {
  matterPhaseVelocity,
  packetComponents,
  packetWidth,
  speedSpread,
  sumComponents,
  type WaveComponent,
} from "@/lib/physics/quantum/wave-packet";

// ---- FIG.09a: building a packet ----

export type SpectrumShape = "bell" | "equal";

/**
 * `count` evenly spaced waves about k0, amplitudes adding to 1, whose spread in
 * k is σ_k.
 *
 * "bell": from ten waves up this is `packetComponents` (Gaussian amplitudes over
 * ±4σ_k). With fewer, the amplitudes are binomial (1 1, 1 2 1, 1 3 3 1, …): the
 * same bell in the making, with the waves cancelling completely midway between
 * two copies, so each copy has a width of its own from two waves on.
 * "equal": equal amplitudes.
 */
export function builderWaves(k0: number, sigmaK: number, count: number, shape: SpectrumShape): WaveComponent[] {
  if (count <= 1) return [{ k: k0, amplitude: 1 }];
  if (shape === "bell" && count >= 10) return packetComponents(k0, sigmaK, count);
  const n = count - 1;
  const step = sigmaK * (shape === "equal" ? Math.sqrt(12 / (count * count - 1)) : (2 * Math.sqrt(2 * n - 1)) / n);
  let binomial = 1;
  const raw = Array.from({ length: count }, (_, j) => {
    if (j > 0) binomial = (binomial * (n - j + 1)) / j;
    return { k: k0 + (j - n / 2) * step, amplitude: shape === "equal" ? 1 : binomial };
  });
  const total = raw.reduce((sum, c) => sum + c.amplitude, 0);
  return raw.map((c) => ({ k: c.k, amplitude: c.amplitude / total }));
}

/** Distance between copies of the packet, 2π/(spacing in k); infinite for one wave. */
export function copyDistance(waves: readonly WaveComponent[]): number {
  return waves.length < 2 ? Infinity : (2 * Math.PI) / (waves[1].k - waves[0].k);
}

/** Standard deviation of k, each wave weighted by its amplitude squared. */
export function wavenumberSpread(waves: readonly WaveComponent[]): number {
  let weight = 0, mean = 0, square = 0;
  for (const { k, amplitude } of waves) {
    const w = amplitude * amplitude;
    weight += w; mean += w * k; square += w * k * k;
  }
  mean /= weight;
  return Math.sqrt(Math.max(0, square / weight - mean * mean));
}

/**
 * Standard deviation of |ψ|² over the one copy centred on x = 0. A finite sum
 * of evenly spaced waves repeats for ever, so over all space it has no width.
 */
export function copyWidth(waves: readonly WaveComponent[]): number {
  const period = copyDistance(waves);
  if (!Number.isFinite(period)) return Infinity;
  const steps = 2000;
  let total = 0, square = 0;
  for (let i = 0; i < steps; i++) {
    const x = ((i + 0.5) / steps - 0.5) * period;
    const density = sumComponents(x, waves).envelope ** 2;
    total += density; square += density * x * x;
  }
  return Math.sqrt(square / total);
}

// ---- FIG.09b: following one crest ----

/** Where the crest that was at x0 is at time t: it moves at ω/k = v/2. */
export function matterCrest(x0: number, t: number, k: number, mass: number): number {
  return x0 + matterPhaseVelocity(k, mass) * t;
}

/** A Gaussian packet of light in vacuum: every wave moves at c, so the shape never changes. */
export function lightPacket(x: number, t: number, { k0, sigma0 }: { k0: number; sigma0: number }): { re: number; envelope: number } {
  const xi = x - SPEED_OF_LIGHT * t;
  const envelope = Math.exp(-(xi * xi) / (4 * sigma0 * sigma0));
  return { re: envelope * Math.cos(k0 * xi), envelope };
}

// ---- FIG.09c: three bodies left alone ----

export type SpreadingBody = "electron" | "c60" | "dust";

/** Standard deviation of a position anywhere inside a slit with equal chance: width/√12. */
export function slitSigma(slitWidth: number): number {
  return slitWidth / Math.sqrt(12);
}

/**
 * An electron held to the size of an atom; C₆₀ just behind one 55 nm slit of
 * the Vienna grating (Nairz, Arndt & Zeilinger, Am. J. Phys. 71, 319, 2003);
 * a dust grain of one microgram placed to a micrometre.
 */
export const SPREADING_BODIES: Readonly<Record<SpreadingBody, { mass: number; sigma0: number }>> = {
  electron: { mass: ELECTRON_MASS, sigma0: 1e-10 },
  c60: { mass: C60_MASS, sigma0: slitSigma(55e-9) },
  dust: { mass: 1e-9, sigma0: 1e-6 },
};

/** Time at which a packet reaches the given width (0 if it starts wider). */
export function timeToWidth(sigma0: number, mass: number, width: number): number {
  if (width <= sigma0) return 0;
  return Math.sqrt(width * width - sigma0 * sigma0) / speedSpread(sigma0, mass);
}

/** Height of |ψ|² at x from the centre, compared with the starting peak. */
export function relativeDensity(x: number, t: number, sigma0: number, mass: number): number {
  const width = packetWidth(sigma0, mass, t);
  return (sigma0 / width) * Math.exp(-(x * x) / (2 * width * width));
}

/** The starting width that gives the narrowest packet after a time t: √(ħt/2m). It has then grown by √2. */
export function bestStartingWidth(t: number, mass: number): number {
  return Math.sqrt(speedSpread(1, mass) * t);
}
