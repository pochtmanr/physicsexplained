/**
 * Matter wavelengths beside real sizes, and waves summed lap by lap round an
 * orbit (QM § 05 · FIG.06). Built on `matter-waves.ts`; SI units.
 */
import { BOHR_RADIUS, HC_EV_NM, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { PARTICLE_MASS, momentumFromSpeed, orbitClosure, type MatterParticle } from "./matter-waves";

export type MatterBody = MatterParticle | "ball";

/** A baseball, 145 g (the rules allow 142 to 149 g). */
export const BALL_MASS = 0.145;

export const BODY_MASS: Readonly<Record<MatterBody, number>> = { ...PARTICLE_MASS, ball: BALL_MASS };

/**
 * Speeds offered for each body, m/s. The starting values are real cases: a
 * 100 eV electron, a thermal neutron, C₆₀ in the 1999 Vienna beam, a hard throw.
 */
export const BODY_SPEED: Readonly<Record<MatterBody, { min: number; max: number; start: number }>> = {
  electron: { min: 1e3, max: 2.7e8, start: 5.93e6 },
  proton: { min: 1e2, max: 1e8, start: 1e5 },
  neutron: { min: 5, max: 1e7, start: 2200 },
  helium: { min: 1, max: 1e7, start: 1000 },
  c60: { min: 1, max: 1e3, start: 220 },
  ball: { min: 0.01, max: 50, start: 40 },
};

/** Kinetic energy (γ − 1)mc², written so that it stays exact at low speed. */
export function kineticFromSpeed(mass: number, speed: number): number {
  const beta = speed / SPEED_OF_LIGHT;
  const gamma = 1 / Math.sqrt(1 - beta * beta);
  const p = momentumFromSpeed(mass, speed);
  return (p * p) / (mass * (gamma + 1));
}

/** Width of a hydrogen atom taken as twice the Bohr radius, m. */
export const ATOM_SIZE = 2 * BOHR_RADIUS;

/** Typical sizes, m. The nucleus is gold's: 2 × 1.2 fm × 197^(1/3). */
export const REFERENCE_SIZES = [
  { key: "nucleus", size: 2 * 1.2e-15 * Math.cbrt(197) },
  { key: "atom", size: ATOM_SIZE },
  { key: "virus", size: 1e-7 },
  { key: "cell", size: 8e-6 },
  { key: "hair", size: 8e-5 },
] as const;

/** Distance between neighbouring atoms in common solids: diamond 0.154 nm, sodium 0.37 nm. */
export const ATOM_SPACING_RANGE = [1.5e-10, 4e-10] as const;

/** Exponent of the power-of-ten window that holds between 1 and 10 waves. */
export function windowExponent(wavelength: number): number {
  return Math.floor(Math.log10(wavelength) + 1e-9) + 1;
}

/** Wavelength of light whose photons have energy `ev`, in metres. */
export function lightWavelengthEv(ev: number): number {
  return (HC_EV_NM / ev) * 1e-9;
}

/**
 * Average of the first `laps` passes of a wave cos(waves·θ) that keeps running
 * round a circle: lap j arrives with the extra phase 2π·waves·j. Its amplitude
 * is `orbitClosure(waves, laps)`.
 */
export function orbitLapAverage(waves: number, laps: number, theta: number): number {
  const nearest = Math.round(waves);
  // Only the fraction matters for the lap phase; it keeps whole numbers exact.
  const off = waves - nearest;
  const s = Math.sin(Math.PI * off);
  const signed =
    Math.abs(s) < 1e-9 ? 1 : (Math.sign(Math.sin(laps * Math.PI * off) / s) || 1) * orbitClosure(waves, laps);
  return signed * Math.cos(waves * theta + Math.PI * off * (laps - 1));
}
