/**
 * Gauss's law in symmetry-reduced form.
 *
 * The integral statement is
 *   ∮ E · dA = Q_enclosed / ε₀
 * which is what we mean when we say "the flux through any closed
 * surface depends only on the charge inside."
 *
 * For three high-symmetry geometries (sphere, long line, wide sheet) the
 * surface integral collapses to algebra, and the field on the Gaussian
 * surface follows in one line. The charged ball and the charged shell are the
 * spherical case with the enclosed charge written as a function of radius.
 *
 * Fields are signed: positive means pointing away from the charge.
 */

import { EPSILON_0 } from "./constants";

/**
 * Total electric flux through a sphere of any radius `r` enclosing a
 * point charge `q`.
 *
 * Returns `q / ε₀` — note the deliberate absence of `r`. That's the
 * content of Gauss's law for this case: the field falls as 1/r² while the
 * sphere's area grows as r², so the product is set by the charge alone.
 *
 * The `r` argument is taken to make the API self-documenting; the
 * function ignores it on purpose. Tests check it against E·4πr².
 *
 * Units: q in coulombs → flux in V·m (equivalently N·m²/C).
 */
export function fluxThroughSphere(q: number, _r: number): number {
  return q / EPSILON_0;
}

/**
 * Field at radius `r` from a spherically symmetric charge
 * distribution that encloses a total charge `qEnclosed` inside `r`.
 *
 * This is the Gauss-law derivation of the inverse-square field for any
 * spherical configuration: a point charge, a uniformly charged sphere
 * (outside its surface), a thin spherical shell (outside), and so on.
 *
 *   E(r) = qEnclosed / (4π · ε₀ · r²)
 *
 * Units: qEnclosed in C, r in m, return in N/C. `eps0` defaults to the
 * CODATA value; problems pass the rounded value they quote, as do the line
 * and plane functions below.
 */
export function fieldFromSphericalSymmetry(
  qEnclosed: number,
  r: number,
  eps0: number = EPSILON_0,
): number {
  if (r <= 0) {
    throw new Error(
      `fieldFromSphericalSymmetry: r must be positive (got ${r}).`,
    );
  }
  return qEnclosed / (4 * Math.PI * eps0 * r * r);
}

/**
 * Field at perpendicular distance `s` from an infinite line of
 * charge with linear charge density `lambda` (C/m). Cylindrical Gaussian
 * surface; the symmetry is translation along the line and rotation
 * around it.
 *
 *   E(s) = λ / (2π · ε₀ · s)
 *
 * Note the 1/s falloff — slower than a point charge's 1/r², because the
 * line keeps contributing as you move along it.
 */
export function fieldFromLineSymmetry(lambda: number, s: number, eps0: number = EPSILON_0): number {
  if (s <= 0) {
    throw new Error(`fieldFromLineSymmetry: s must be positive (got ${s}).`);
  }
  return lambda / (2 * Math.PI * eps0 * s);
}

/**
 * Field at any distance from an infinite plane of charge with
 * surface charge density `sigma` (C/m²). Pillbox Gaussian surface
 * straddling the sheet.
 *
 *   E = σ / (2 · ε₀)
 *
 * Distance does not appear. The field is uniform and points away from
 * (or toward, for negative σ) the sheet. This is the limiting case
 * that gives a parallel-plate capacitor its constant interior field.
 */
export function fieldFromPlaneSymmetry(sigma: number, eps0: number = EPSILON_0): number {
  return sigma / (2 * eps0);
}

/**
 * Net flux through any closed surface that encloses a total charge
 * `qEnclosed` (C): Q_enc / ε₀, in N·m²/C. The shape of the surface does not
 * enter. `eps0` defaults to the CODATA value; problems pass the rounded value
 * they quote.
 */
export function enclosedFlux(qEnclosed: number, eps0: number = EPSILON_0): number {
  return qEnclosed / eps0;
}

/** Flux of a uniform field `field` (N/C) through a flat area (m²) whose normal is at `angleRad` to it. */
export function fluxThroughFlatSurface(field: number, area: number, angleRad: number): number {
  return field * area * Math.cos(angleRad);
}

/** How a charged sphere of radius R carries its charge: all through its volume, or only on its surface. */
export type ChargedSphereKind = "ball" | "shell";

/**
 * Charge inside a concentric sphere of radius `r`, for a total charge `Q`
 * spread evenly through a ball of radius `R` (Q·r³/R³ inside) or over a thin
 * shell of radius `R` (nothing inside). At r = R everything counts as inside.
 */
export function enclosedCharge(kind: ChargedSphereKind, Q: number, R: number, r: number): number {
  if (!(R > 0) || r < 0) throw new Error(`enclosedCharge: need R > 0 and r ≥ 0 (got R = ${R}, r = ${r}).`);
  if (r >= R) return Q;
  return kind === "ball" ? Q * (r / R) ** 3 : 0;
}

/**
 * Field at radius `r` of a charged ball or shell, N/C. A ball: Q·r/(4πε₀R³)
 * inside, Q/(4πε₀r²) outside, continuous at R. A shell: zero inside and
 * Q/(4πε₀r²) outside; the value returned at r = R is the one just outside.
 */
export function chargedSphereField(kind: ChargedSphereKind, Q: number, R: number, r: number): number {
  const inside = enclosedCharge(kind, Q, R, r);
  return r === 0 ? 0 : fieldFromSphericalSymmetry(inside, r);
}

/** Charge per area of a sphere of radius `R` carrying `Q` on its surface, C/m². */
export function shellSurfaceDensity(Q: number, R: number): number {
  return Q / sphereArea(R);
}

/** Step in the field across a charged surface, from one side to the other: σ/ε₀, N/C. */
export function fieldJump(sigma: number, eps0: number = EPSILON_0): number {
  return sigma / eps0;
}

/** Area of a sphere of radius `r`, 4πr², m². */
export function sphereArea(r: number): number {
  return 4 * Math.PI * r * r;
}
