/**
 * The electron biprism (dictionary figure for `electron-biprism`).
 *
 * A thin charged filament stands between two earthed plates. With the
 * potential V ln(r/b)/ln(a/b) round it, an electron that passes at any small
 * distance is turned towards the filament by the same angle,
 *   α = π e V / (p v ln(b/a)),
 * as in Tonomura et al., Am. J. Phys. 57, 117 (1989), eqs. (5) and (6). The two
 * halves of a beam from a point source then cross and interfere with fringe
 * spacing λ(l + l′)/(2αl). SI units; angles in radians.
 */
import { ELECTRON_MASS, ELECTRON_VOLT } from "@/lib/physics/constants";
import { deBroglieWavelength, momentumFromKinetic, speedFromMomentum } from "./matter-waves";

export interface BiprismSetup {
  /** Voltage that accelerated the electrons. */
  beamVolts: number;
  /** Filament voltage against the plates; positive draws the halves together. */
  filamentVolts: number;
  /** Filament radius. */
  a: number;
  /** Filament to earthed plate. */
  b: number;
  /** Source to filament. */
  l: number;
  /** Filament to the plane where the fringes form. */
  lPrime: number;
}

/**
 * Hitachi, 1989: 50 kV, 10 V, a = 0.5 µm and b = 5 mm are the paper's, and so is
 * the angle at which the halves cross, λ/s = 8 × 10⁻⁶ rad. The paper does not give
 * l and l′. Its ratio l′/l = 6 does not go with that angle: eq. (6) with the
 * electrons' true speed then gives 1.0 × 10⁻⁵ rad and 0.53 µm. The lengths here
 * (ratio 8) are chosen to give the reported angle and fringes.
 */
export const HITACHI: BiprismSetup = {
  beamVolts: 50e3, filamentVolts: 10, a: 0.5e-6, b: 5e-3, l: 0.04, lPrime: 0.32,
};

/** Angle by which each half of the beam is turned towards the axis. */
export function biprismDeflection(s: BiprismSetup): number {
  const p = momentumFromKinetic(ELECTRON_MASS, s.beamVolts * ELECTRON_VOLT);
  const v = speedFromMomentum(ELECTRON_MASS, p);
  return (Math.PI * ELECTRON_VOLT * s.filamentVolts) / (p * v * Math.log(s.b / s.a));
}

export function biprismWavelength(s: BiprismSetup): number {
  return deBroglieWavelength(momentumFromKinetic(ELECTRON_MASS, s.beamVolts * ELECTRON_VOLT));
}

/** Distance between the two images of the source the halves seem to come from. */
export function virtualSourceSeparation(s: BiprismSetup): number {
  return 2 * biprismDeflection(s) * s.l;
}

/** Fringe spacing λ(l + l′)/(2αl), or null when the halves are not drawn together. */
export function biprismFringe(s: BiprismSetup): number | null {
  const separation = virtualSourceSeparation(s);
  return separation <= 0 ? null : (biprismWavelength(s) * (s.l + s.lPrime)) / separation;
}

/** Where a ray that passes the filament at height x (≠ 0) meets the plane. */
export function rayAtPlane(x: number, s: BiprismSetup): number {
  return (x * (s.l + s.lPrime)) / s.l - Math.sign(x) * biprismDeflection(s) * s.lPrime;
}

/** Width of the overlap in the plane; 0 while the filament's shadow is still open. */
export function overlapWidth(s: BiprismSetup): number {
  return Math.max(0, -2 * rayAtPlane(s.a, s));
}

/**
 * Intensity at height x in the plane, in units of one half of the beam: 0 in the
 * shadow, 1 where one half arrives, 0 to 4 in the overlap. Diffraction at the
 * filament's edges is left out.
 */
export function biprismIntensity(x: number, s: BiprismSetup): number {
  const edge = rayAtPlane(s.a, s);
  if (edge >= 0) return Math.abs(x) >= edge ? 1 : 0;
  if (Math.abs(x) > -edge) return 1;
  return 4 * Math.cos((Math.PI * x) / biprismFringe(s)!) ** 2;
}
