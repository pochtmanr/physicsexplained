/**
 * De Broglie matter waves (QM § 05 · FIG.06, and shared by FIG.07–09).
 *
 * Every particle of momentum p has a wavelength λ = h/p. Kinetic energies are
 * in joules and lengths in metres inside the functions; the relativistic
 * momentum is used throughout, so a 200 kV microscope electron and a slow C₆₀
 * molecule go through the same code. Constants only from
 * `@/lib/physics/constants`.
 */

import {
  ATOMIC_MASS_UNIT,
  BOHR_RADIUS,
  ELECTRON_MASS,
  ELECTRON_VOLT,
  PLANCK_CONSTANT,
  PROTON_MASS,
  SPEED_OF_LIGHT,
} from "@/lib/physics/constants";

/** Neutron mass, kg (CODATA 2018). */
export const NEUTRON_MASS = 1.67492749804e-27;
/** Helium-4 atom, 4.002602 u. */
export const HELIUM_ATOM_MASS = 4.002602 * ATOMIC_MASS_UNIT;
/** C₆₀ with carbon-12 only: exactly 720 u. */
export const C60_MASS = 720 * ATOMIC_MASS_UNIT;

export type MatterParticle = "electron" | "proton" | "neutron" | "helium" | "c60";

export const PARTICLE_MASS: Readonly<Record<MatterParticle, number>> = {
  electron: ELECTRON_MASS,
  proton: PROTON_MASS,
  neutron: NEUTRON_MASS,
  helium: HELIUM_ATOM_MASS,
  c60: C60_MASS,
};

/** λ = h/p, in metres. */
export function deBroglieWavelength(momentum: number): number {
  return PLANCK_CONSTANT / momentum;
}

/** Momentum of a body of mass m at speed v: p = γmv. */
export function momentumFromSpeed(mass: number, speed: number): number {
  const beta = speed / SPEED_OF_LIGHT;
  return (mass * speed) / Math.sqrt(1 - beta * beta);
}

/** Momentum from kinetic energy K (J): pc = √(K² + 2Kmc²). */
export function momentumFromKinetic(mass: number, kinetic: number): number {
  const rest = mass * SPEED_OF_LIGHT * SPEED_OF_LIGHT;
  return Math.sqrt(kinetic * kinetic + 2 * kinetic * rest) / SPEED_OF_LIGHT;
}

/** Speed from momentum: v = pc²/E. */
export function speedFromMomentum(mass: number, momentum: number): number {
  const mc = mass * SPEED_OF_LIGHT;
  return (momentum * SPEED_OF_LIGHT) / Math.hypot(momentum, mc);
}

export function wavelengthFromSpeed(mass: number, speed: number): number {
  return deBroglieWavelength(momentumFromSpeed(mass, speed));
}

export function wavelengthFromKineticEv(mass: number, ev: number): number {
  return deBroglieWavelength(momentumFromKinetic(mass, ev * ELECTRON_VOLT));
}

/** Wavelength of an electron accelerated from rest through `volts`. */
export function electronWavelength(volts: number): number {
  return wavelengthFromKineticEv(ELECTRON_MASS, volts);
}

/** The slow-particle formula h/√(2mK); too long at high energy. */
export function wavelengthNonRelativisticEv(mass: number, ev: number): number {
  return PLANCK_CONSTANT / Math.sqrt(2 * mass * ev * ELECTRON_VOLT);
}

// ---- Waves around a Bohr orbit ----

/** Electron wavelength on hydrogen's nth Bohr orbit: 2πr_n / n = 2πn a₀. */
export function orbitWavelength(n: number): number {
  return 2 * Math.PI * n * BOHR_RADIUS;
}

/**
 * What is left of a wave that has run round a closed orbit `laps` times with
 * `waves` wavelengths per lap, added to itself: |Σ exp(2πi·waves·j)| / laps.
 * 1 for a whole number of waves; tends to 0 for any other as laps grow.
 */
export function orbitClosure(waves: number, laps: number): number {
  const half = Math.PI * waves;
  const s = Math.sin(half);
  if (Math.abs(s) < 1e-9) return 1;
  return Math.abs(Math.sin(laps * half) / (laps * s));
}
