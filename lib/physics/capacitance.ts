import { EPSILON_0 } from "./constants";

/**
 * Parallel-plate capacitance.
 *
 *   C = ε₀ · κ · A / d
 *
 * Two flat conducting plates of area `A` (m²) held a distance `d` (m) apart,
 * with a dielectric of relative permittivity `kappa` filling the gap. With
 * vacuum (κ = 1), this reduces to the geometric form C = ε₀ A / d.
 *
 * The result is in farads (F = C/V = A·s/V). `eps0` defaults to the CODATA
 * value; problems pass the rounded value they quote.
 */
export function parallelPlateCapacitance(
  A: number,
  d: number,
  kappa: number = 1,
  eps0: number = EPSILON_0,
): number {
  return (eps0 * kappa * A) / d;
}

/**
 * Energy stored on a charged capacitor at voltage V.
 *
 *   U = ½ C V²
 *
 * Equivalently U = Q²/(2C) = ½ Q V. The ½ is there because the voltage rises
 * from 0 to V while the charge goes on, so an average bit of charge is moved
 * through ½V. How much energy the source spends on top of this depends on how
 * the capacitor is charged: see `capacitor-charging.ts`.
 */
export function energyStored(C: number, V: number): number {
  return 0.5 * C * V * V;
}

/**
 * Energy density of an electric field, in J/m³.
 *
 *   u = ½ ε₀ κ E²
 *
 * The field itself is the storage medium. Integrate `u` over a region of space
 * and you get the total energy stored in that region. For a parallel-plate
 * capacitor, ∫u dV recovers ½ C V² exactly.
 */
export function energyDensity(E: number, kappa: number = 1, eps0: number = EPSILON_0): number {
  return 0.5 * eps0 * kappa * E * E;
}

/**
 * Capacitance of a lone sphere of radius `R` (m), measured against infinity.
 *
 *   C = 4π ε₀ R
 */
export function sphereCapacitance(R: number, eps0: number = EPSILON_0): number {
  return 4 * Math.PI * eps0 * R;
}

/**
 * Pull between two charged plates of area `A` with a field `E` in the empty
 * gap, in newtons.
 *
 *   F = ½ ε₀ E² A = Q² / (2 ε₀ A)
 *
 * Each plate sits in the other plate's field alone, which is E/2.
 */
export function plateForce(E: number, A: number, eps0: number = EPSILON_0): number {
  return energyDensity(E, 1, eps0) * A;
}
