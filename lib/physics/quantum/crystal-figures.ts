/**
 * What the three electron-diffraction figures (QM § 05 · FIG.07) add to
 * `electron-diffraction.ts`: the energy electrons gain inside a metal, and the
 * photographic plate behind G. P. Thomson's foils.
 *
 * Lengths in metres, angles in radians, energies as accelerating voltages.
 */
import { ELECTRON_MASS, ELECTRON_VOLT, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { seededRandom } from "@/lib/physics/double-slit";
import { FCC_CELL, FCC_REFLECTIONS, cubicPlaneSpacing, ringRadius } from "./electron-diffraction";
import { electronWavelength } from "./matter-waves";

/** Spacing of the planes of rock salt parallel to a cube face, 0.282 nm. */
export const ROCK_SALT_PLANE_SPACING = 2.82e-10;

/** Edge of nickel's cubic cell, 3.52 Å. */
export const NICKEL_CELL = 3.52e-10;

/** Spacing of planes that pass through rows D apart and are tilted by `tilt`. */
export function tiltedPlaneSpacing(rowSpacing: number, tilt: number): number {
  return rowSpacing * Math.sin(tilt);
}

/**
 * Wavelength inside a metal. An electron that enters gains `innerVolts` of
 * kinetic energy, so its wave is shorter inside than outside.
 */
export function wavelengthInMetal(volts: number, innerVolts: number): number {
  return electronWavelength(volts + innerVolts);
}

// ---- Thomson's plate ----

/** Foil to photographic plate in Thomson's 1927 camera, 32.5 cm. */
export const FOIL_TO_PLATE = 0.325;

/** Radii on the plate, metres, of the first five rings of gold. */
export function goldRings(volts: number, distance = FOIL_TO_PLATE): number[] {
  const lambda = electronWavelength(volts);
  return FCC_REFLECTIONS.map((hkl) => ringRadius(lambda, cubicPlaneSpacing(FCC_CELL.gold, hkl), distance)!);
}

/**
 * Thomson's test: ring diameter × √V × √(1 + eV/2mc²) must not depend on V.
 * Returned in cm·V^½, the unit of his table.
 */
export function thomsonProduct(radius: number, volts: number): number {
  const rest = (ELECTRON_MASS * SPEED_OF_LIGHT ** 2) / ELECTRON_VOLT;
  return 2 * radius * 100 * Math.sqrt(volts) * Math.sqrt(1 + volts / (2 * rest));
}

/** How far the drawn magnet moves the beam on the plate at 10 kV (schematic). */
const MAGNET_SHIFT_10KV = 7e-3;

/** Shift of the whole pattern by the magnet: in proportion to 1/p, so to λ. */
export function magnetShift(volts: number): number {
  return (MAGNET_SHIFT_10KV * electronWavelength(volts)) / electronWavelength(1e4);
}

/** Number of plane families {hkl} that feed each of the five rings. */
const MULTIPLICITY = [8, 6, 12, 24, 8] as const;

/**
 * Share of the spots on each ring. Schematic: more equivalent planes, more
 * spots; higher orders weaker. Only the radii are computed physics.
 */
export const RING_SHARES: readonly number[] = (() => {
  const raw = FCC_REFLECTIONS.map(([h, k, l], i) => MULTIPLICITY[i]! / (h * h + k * k + l * l));
  const total = raw.reduce((a, b) => a + b, 0);
  return raw.map((w) => w / total);
})();

export interface RingSpot {
  /** Index into `FCC_REFLECTIONS`. */
  ring: number;
  /** Direction on the plate, radians. */
  azimuth: number;
  /** Offset from the ideal radius, −1 to 1, for the finite beam width. */
  jitter: number;
}

/**
 * Spots made by `count` small crystals, one each, that happen to be tilted at
 * the Bragg angle for one of the rings. The list for a larger count begins
 * with the list for a smaller one, so adding crystals never moves a spot.
 */
export function ringSpots(count: number, seed = 1927): RingSpot[] {
  const random = seededRandom(seed);
  const spots: RingSpot[] = [];
  for (let i = 0; i < count; i++) {
    let pick = random();
    let ring = 0;
    while (ring < RING_SHARES.length - 1 && pick >= RING_SHARES[ring]!) {
      pick -= RING_SHARES[ring]!;
      ring++;
    }
    spots.push({ ring, azimuth: 2 * Math.PI * random(), jitter: random() + random() - 1 });
  }
  return spots;
}
