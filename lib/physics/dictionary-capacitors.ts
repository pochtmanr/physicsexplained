/**
 * Maths of the dictionary figures on capacitors: capacitance, capacitor, Leyden jar,
 * farad, field energy density and capacitor charging. SI units throughout.
 */
import { energyStored, parallelPlateCapacitance } from "./capacitance";
import { EPSILON_0, K_COULOMB } from "./constants";

/** One metre of a coaxial cable, wire radius a, inner radius of the shield b: 2πε₀κ/ln(b/a). */
export function coaxialCapacitancePerMetre(a: number, b: number, kappa = 1): number {
  return (2 * Math.PI * EPSILON_0 * kappa) / Math.log(b / a);
}

/** Side by side: the charges add. */
export function parallelCapacitance(parts: readonly number[]): number {
  return parts.reduce((sum, c) => sum + c, 0);
}

/** One after another: the voltages add. */
export function seriesCapacitance(parts: readonly number[]): number {
  return 1 / parts.reduce((sum, c) => sum + 1 / c, 0);
}

/** Side of the square plates that give capacitance C across a gap d filled with κ. */
export function plateSideFor(C: number, d: number, kappa = 1): number {
  return Math.sqrt((C * d) / (EPSILON_0 * kappa));
}

/**
 * A mains supply at `f` hertz through a full-wave rectifier (ideal diodes), feeding a
 * load R with a capacitor C across it. Settled state. The output follows the source
 * until the source falls faster than the capacitor empties, then decays as e^(−t/RC).
 */
export function smoothedVoltage(t: number, peak: number, f: number, R: number, C: number): number {
  const w = 2 * Math.PI * f;
  const phase = ((w * t) % Math.PI + Math.PI) % Math.PI;
  const k = w * R * C;
  if (!(k > 0)) return peak * Math.sin(phase);
  const leave = Math.PI - Math.atan(k);
  const decay = (after: number) => Math.sin(leave) * Math.exp(-after / k);
  if (phase >= leave) return peak * decay(phase - leave);
  return peak * Math.max(Math.sin(phase), decay(phase + Math.PI - leave));
}

/** The lowest voltage of the smoothed output, found where the source takes over again. */
export function smoothedMinimum(peak: number, f: number, R: number, C: number): number {
  const w = 2 * Math.PI * f;
  const k = w * R * C;
  if (!(k > 0)) return 0;
  const leave = Math.PI - Math.atan(k);
  let lo = 0;
  let hi = Math.PI / 2;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (Math.sin(mid) < Math.sin(leave) * Math.exp(-(mid + Math.PI - leave) / k)) lo = mid;
    else hi = mid;
  }
  return peak * Math.sin(lo);
}

/** A Leyden jar as a bent plate capacitor: coated wall and base, glass thin beside the width. */
export function jarCapacitance(diameter: number, coatHeight: number, glass: number, kappa: number): number {
  const area = Math.PI * diameter * coatHeight + (Math.PI * diameter * diameter) / 4;
  return parallelPlateCapacitance(area, glass, kappa);
}

/**
 * A jar fed by a machine that delivers a steady current, inside coating charged against the ground.
 * Outer coating earthed: the whole jar takes charge. Outer coating insulated: the jar is in series
 * with the small capacitance `stray` between the coating and the room.
 * At `limit` volts the charge leaks and sparks away as fast as it arrives.
 */
export function jarCharging(t: number, current: number, jar: number, stray: number, earthed: boolean, limit: number) {
  const C = earthed ? jar : seriesCapacitance([jar, stray]);
  const V = Math.min(limit, (current * t) / C);
  const q = C * V;
  /** Voltage across the glass, which is what a hand on both coatings feels. */
  const glass = q / jar;
  return { V, q, glass, energy: energyStored(jar, glass), full: (C * limit) / current };
}

/** Constant current I into an empty capacitor: V = I·t/C. */
export function constantCurrentVoltage(I: number, t: number, C: number): number {
  return (I * t) / C;
}

/** Field of a charged metal ball, r measured from its centre. */
export function ballField(Q: number, R: number, r: number): number {
  return r < R ? 0 : (K_COULOMB * Q) / (r * r);
}

/** All the energy in the field of a charged metal ball: kQ²/2R. */
export function ballFieldEnergy(Q: number, R: number): number {
  return (K_COULOMB * Q * Q) / (2 * R);
}

/** Share of that energy between the surface and the distance r: 1 − R/r. */
export function ballEnergyShare(R: number, r: number): number {
  return r <= R ? 0 : 1 - R / r;
}

/** Time for a capacitor charged through R from empty to reach the share p of the full voltage: −RC·ln(1 − p). */
export function chargeTime(p: number, R: number, C: number): number {
  return -R * C * Math.log(1 - p);
}
