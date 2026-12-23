/**
 * Matter-wave packets (QM § 05 · FIG.09).
 *
 * A free slow particle has ω = ħk²/2m. Crests move at ω/k = v/2, the packet at
 * dω/dk = ħk/m = v. σ is always the standard deviation of |ψ|² in x, and a
 * Gaussian packet starts at the least spread waves allow, σ_x σ_k = ½.
 * SI units. (`lib/physics/dispersion.ts` holds the general, unit-free version;
 * its `gaussianWidth` uses the width of |ψ|, which is √2 times this σ.)
 */
import { H_BAR, SPEED_OF_LIGHT } from "@/lib/physics/constants";

/** ω(k) = ħk²/2m. */
export function matterOmega(k: number, mass: number): number {
  return (H_BAR * k * k) / (2 * mass);
}

/** Speed of the crests, ħk/2m: half the particle's speed. */
export function matterPhaseVelocity(k: number, mass: number): number {
  return (H_BAR * k) / (2 * mass);
}

/** Speed of the packet, ħk/m: the particle's speed. */
export function matterGroupVelocity(k: number, mass: number): number {
  return (H_BAR * k) / mass;
}

/**
 * Crest speed when the frequency counts the rest energy, as de Broglie's did:
 * E/p = c²/v, always above c. The packet still moves at v.
 */
export function relativisticPhaseVelocity(speed: number): number {
  return (SPEED_OF_LIGHT * SPEED_OF_LIGHT) / speed;
}

/** ħt / 2mσ₀²: the time in units of the packet's own spreading time. */
function spreadRatio(sigma0: number, mass: number, t: number): number {
  return (H_BAR * t) / (2 * mass * sigma0 * sigma0);
}

/** σ(t) = σ₀ √(1 + (ħt/2mσ₀²)²). */
export function packetWidth(sigma0: number, mass: number, t: number): number {
  return sigma0 * Math.hypot(1, spreadRatio(sigma0, mass, t));
}

/** Time for σ to double: √3 · 2mσ₀²/ħ. */
export function doublingTime(sigma0: number, mass: number): number {
  return (Math.sqrt(3) * 2 * mass * sigma0 * sigma0) / H_BAR;
}

/** Spread of speeds in the packet, ħ/2mσ₀: how fast σ grows at late times. */
export function speedSpread(sigma0: number, mass: number): number {
  return H_BAR / (2 * mass * sigma0);
}

export interface PacketValue {
  re: number;
  im: number;
  /** |ψ|², per metre. */
  density: number;
}

/** The free Gaussian packet in closed form, centred on x = 0 at t = 0. */
export function freePacket(
  x: number,
  t: number,
  { k0, sigma0, mass }: { k0: number; sigma0: number; mass: number },
): PacketValue {
  const tau = spreadRatio(sigma0, mass, t);
  const xi = x - matterGroupVelocity(k0, mass) * t;
  const spread = 1 + tau * tau;
  const width = sigma0 * Math.sqrt(spread);
  const size = Math.exp(-(xi * xi) / (4 * width * width)) / (2 * Math.PI * width * width) ** 0.25;
  const phase =
    k0 * x -
    matterOmega(k0, mass) * t +
    (tau * xi * xi) / (4 * width * width) -
    Math.atan(tau) / 2;
  return { re: size * Math.cos(phase), im: size * Math.sin(phase), density: size * size };
}

export interface WaveComponent {
  k: number;
  amplitude: number;
}

/**
 * `count` waves evenly spaced over ±4σ_k about k0 with Gaussian amplitudes
 * that add to 1 (one wave: the plain wave k0). |ψ|² then has σ_x = 1/(2σ_k)
 * near x = 0, and copies of the packet appear 2π/Δk apart.
 */
export function packetComponents(k0: number, sigmaK: number, count: number): WaveComponent[] {
  if (count <= 1) return [{ k: k0, amplitude: 1 }];
  const step = (8 * sigmaK) / (count - 1);
  const raw = Array.from({ length: count }, (_, j) => {
    const offset = -4 * sigmaK + j * step;
    return { k: k0 + offset, amplitude: Math.exp(-((offset / (2 * sigmaK)) ** 2)) };
  });
  const total = raw.reduce((sum, c) => sum + c.amplitude, 0);
  return raw.map((c) => ({ k: c.k, amplitude: c.amplitude / total }));
}

/** Sum of the components at x (t = 0): real part and envelope |Σ|. */
export function sumComponents(x: number, components: readonly WaveComponent[]): { re: number; envelope: number } {
  let re = 0;
  let im = 0;
  for (const { k, amplitude } of components) {
    re += amplitude * Math.cos(k * x);
    im += amplitude * Math.sin(k * x);
  }
  return { re, envelope: Math.hypot(re, im) };
}
