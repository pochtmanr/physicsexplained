/**
 * Mass and wavelength of particles in published interference experiments
 * (dictionary figure for `matter-wave-interferometry`). Masses in kg,
 * wavelengths in metres. The speed is worked out from the two, never quoted.
 */
import { ATOMIC_MASS_UNIT, ELECTRON_MASS } from "@/lib/physics/constants";
import {
  C60_MASS, HELIUM_ATOM_MASS, NEUTRON_MASS, deBroglieWavelength, electronWavelength, speedFromMomentum,
  wavelengthFromSpeed,
} from "./matter-waves";

export type RecordId = "electron" | "neutron" | "helium" | "sodium" | "c60" | "porphyrin" | "cluster";

export interface MatterRecord {
  id: RecordId;
  year: number;
  mass: number;
  wavelength: number;
}

/** Sodium has one stable isotope, 22.98977 u. */
export const SODIUM_MASS = 22.98977 * ATOMIC_MASS_UNIT;
const CLUSTER_MASS = 172_000 * ATOMIC_MASS_UNIT;

export const MATTER_RECORDS: readonly MatterRecord[] = [
  // Tonomura et al., Am. J. Phys. 57, 117: 50 kV electrons, biprism.
  { id: "electron", year: 1989, mass: ELECTRON_MASS, wavelength: electronWavelength(50e3) },
  // Zeilinger et al., Rev. Mod. Phys. 60, 1067: double slit, 18.45 Å.
  { id: "neutron", year: 1988, mass: NEUTRON_MASS, wavelength: 1.845e-9 },
  // Carnal & Mlynek, Phys. Rev. Lett. 66, 2689: double slit, 100 pm (Cronin et al. 2009).
  { id: "helium", year: 1991, mass: HELIUM_ATOM_MASS, wavelength: 1.0e-10 },
  // Keith et al., Phys. Rev. Lett. 66, 2693: three gratings, 16 pm.
  { id: "sodium", year: 1991, mass: SODIUM_MASS, wavelength: 1.6e-11 },
  // Arndt et al., Nature 401, 680: grating, 2.5 pm at 220 m/s.
  { id: "c60", year: 1999, mass: C60_MASS, wavelength: 2.5e-12 },
  // Fein et al., Nat. Phys. 15, 1242: masses beyond 25 000 u, wavelengths down to 53 fm.
  { id: "porphyrin", year: 2019, mass: 25_000 * ATOMIC_MASS_UNIT, wavelength: 5.3e-14 },
  // Pedalino et al., Nature 649, 866: mean mass 172 000 u at about 160 m/s.
  { id: "cluster", year: 2026, mass: CLUSTER_MASS, wavelength: wavelengthFromSpeed(CLUSTER_MASS, 160) },
];

export const massInUnits = (kg: number) => kg / ATOMIC_MASS_UNIT;

/** Speed of a particle of this mass with this wavelength. */
export function speedFromWavelength(mass: number, wavelength: number): number {
  // p = h/λ is its own inverse.
  return speedFromMomentum(mass, deBroglieWavelength(wavelength));
}
