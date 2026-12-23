import { ELEMENTARY_CHARGE, H_BAR, PLANCK_CONSTANT } from "@/lib/physics/constants";

/**
 * Aharonov-Bohm phase for a charge q traversing a closed loop enclosing magnetic flux Φ_B.
 *   Φ_AB = (q/ℏ) ∮ A·dℓ = (q/ℏ) Φ_B
 * The phase is gauge-invariant in detail (the loop integral of a pure-gauge ∂_μΛ
 * vanishes). Returns the phase in radians.
 */
export function aharonovBohmPhase(charge: number, fluxEnclosed: number): number {
  return (charge * fluxEnclosed) / H_BAR;
}

/**
 * Flux quantum h / |q|: the enclosed flux that shifts the AB phase of a charge q
 * by one full turn. For an electron it is h/e ≈ 4.14×10⁻¹⁵ Wb. For a Cooper pair
 * (q = 2e) it is half of that, h/2e ≈ 2.07×10⁻¹⁵ Wb, the superconducting flux
 * quantum listed by CODATA.
 */
export function fluxQuantum(charge: number): number {
  return PLANCK_CONSTANT / Math.abs(charge);
}

/**
 * Two-slit interference pattern intensity I(x) on a screen at distance L,
 * with slit spacing d, electron de Broglie wavelength λ, and an additional
 * relative phase shift φ between the two paths (the AB phase).
 *
 *   I(x) = I_0 · 4 cos²(π d x / (λ L) + φ/2)
 *
 * Up to overall normalization. Returns a callable I(x) for ergonomic use in scenes.
 */
export function interferencePattern(
  slitSpacing: number,
  screenDistance: number,
  wavelength: number,
  phaseShift: number,
): (x: number) => number {
  const k = (Math.PI * slitSpacing) / (wavelength * screenDistance);
  return (x: number) => {
    const arg = k * x + phaseShift / 2;
    const c = Math.cos(arg);
    return 4 * c * c;
  };
}

/**
 * Convenience: AB phase shift expressed in units of the flux quantum Φ_0,
 * so callers can drive a slider in Φ_0 units and feed the result into
 * interferencePattern's phaseShift argument.
 */
export function abPhaseFromFluxRatio(fluxRatio: number, charge: number): number {
  // Φ_AB = (q/ℏ)·(fluxRatio·Φ_0) = (q/ℏ)·fluxRatio·(h/q) = fluxRatio·2π
  void charge;
  return fluxRatio * 2 * Math.PI;
}

// ── Fringes, in units of their own spacing ─────────────────────────────────
//
// `s` is the place on the screen in fringe spacings λL/d, counted from the
// middle. It is positive towards the side to which the same field would push
// the charge if the charge crossed it. The flux is in units of h/|q|.

/** Where the field is: shut inside the coil, or spread over the paths. */
export type AbField = "coil" | "beam";

/** Slit spacing divided by slit width in the drawn pattern. */
export const AB_SLIT_RATIO = 4;

/** Pattern of one slit alone, (sin x / x)² with x = π s / ratio. 1 in the middle. */
export function abEnvelope(s: number, ratio = AB_SLIT_RATIO): number {
  const x = (Math.PI * s) / ratio;
  if (Math.abs(x) < 1e-9) return 1;
  return (Math.sin(x) / x) ** 2;
}

/**
 * Brightness at `s`, from 0 to 1, with `flux` between the paths.
 *
 * Field in the coil: no force, so the envelope stays and only the fringes move.
 * Field on the paths: the Lorentz force turns the beam by exactly the same
 * distance (φ/2π)·λL/d, so the whole pattern moves, envelope included.
 */
export function abIntensity(s: number, flux: number, field: AbField = "coil"): number {
  const shifted = s - flux;
  return abEnvelope(field === "beam" ? shifted : s) * Math.cos(Math.PI * shifted) ** 2;
}

/** Brightness in the middle of the screen for a charge of `chargeMultiple` × e; flux in h/e. */
export function abCentreIntensity(fluxInHOverE: number, chargeMultiple = 1): number {
  return Math.cos(Math.PI * fluxInHOverE * chargeMultiple) ** 2;
}

const fraction = (x: number) => x - Math.floor(x);

/**
 * Where `count` electrons land, one after another: `s` follows `abIntensity`
 * on [−halfWidth, halfWidth], `across` (0…1) is the place along the fringe.
 * Two low-discrepancy sequences take the place of chance, so a run is the same
 * every time and the first n electrons never depend on `count`.
 */
export function abElectronHits(
  count: number,
  flux: number,
  field: AbField = "coil",
  halfWidth = 3.5,
  cells = 700,
): { s: number; across: number }[] {
  const step = (2 * halfWidth) / cells;
  const cumulative = [0];
  for (let i = 0; i < cells; i++) {
    cumulative.push(cumulative[i] + abIntensity(-halfWidth + (i + 0.5) * step, flux, field));
  }
  const total = cumulative[cells];
  const hits: { s: number; across: number }[] = [];
  for (let k = 0; k < count; k++) {
    const target = fraction((k + 0.5) * 0.7548776662466927) * total;
    let lo = 0;
    let hi = cells;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (cumulative[mid] <= target) lo = mid;
      else hi = mid;
    }
    const inCell = (target - cumulative[lo]) / (cumulative[lo + 1] - cumulative[lo] || 1);
    hits.push({
      s: -halfWidth + (lo + inCell) * step,
      across: fraction((k + 0.5) * 0.5698402909980532),
    });
  }
  return hits;
}

// ── The line integral along each path ──────────────────────────────────────
//
// Lengths in units of X, half the distance from start to end. The coil is at
// the origin, y points up, the field points into the page, so A circles
// clockwise. Integrals are in units of the enclosed flux Φ.

/** Height of the half-ellipse each path follows, in units of X. */
export const AB_PATH_HEIGHT = 0.55;

/** Path 1 passes above the coil, path 2 below it. */
export type AbPath = 1 | 2;

/** Point at `progress` (0…1) along a path from (−1, 0) to (1, 0). */
export function abPathPoint(progress: number, path: AbPath): { x: number; y: number } {
  const angle = Math.PI * progress;
  return {
    x: -Math.cos(angle),
    y: (path === 1 ? 1 : -1) * AB_PATH_HEIGHT * Math.sin(angle),
  };
}

/**
 * Vector potential outside the coil, in units of Φ/X. `gauge` adds the gradient
 * of Λ = gauge·Φ·(x + 1)/2, which changes A everywhere and B nowhere.
 */
export function abVectorPotential(x: number, y: number, gauge = 0): { x: number; y: number } {
  const k = 1 / (2 * Math.PI * (x * x + y * y));
  return { x: k * y + gauge / 2, y: -k * x };
}

/** ∫A·dℓ from the start to `progress`, in units of Φ: the angle swept around the coil over 2π. */
export function abPathIntegral(progress: number, path: AbPath, gauge = 0): number {
  const { x, y } = abPathPoint(progress, 1);
  const swept = (Math.PI - Math.atan2(y, x)) / (2 * Math.PI);
  return (path === 1 ? swept : -swept) + (gauge * (x + 1)) / 2;
}

// ── The magnetised ring of 1986 ────────────────────────────────────────────

/**
 * Flux held in the ring, in units of h/2e. In a superconducting shell the total
 * must be a whole number of units, and a surface current makes up the
 * difference. A normal shell leaves the magnet's own flux as it is.
 */
export function ringFlux(magnetFlux: number, superconducting: boolean): number {
  return superconducting ? Math.round(magnetFlux) : magnetFlux;
}

/** Phase between electrons through the hole and electrons outside, for flux in h/2e. */
export function ringPhase(fluxInHalfQuanta: number): number {
  return Math.PI * fluxInHalfQuanta;
}

/** Offset of the fringes in the hole, 0 ≤ offset < 1 fringe. */
export function fringeOffset(phase: number): number {
  const turns = fraction(phase / (2 * Math.PI));
  return turns > 1 - 1e-9 ? 0 : turns;
}

/** Brightness of the hologram's fringes at `x` (in fringe spacings) for a phase in radians. */
export function hologramIntensity(x: number, phase: number): number {
  return Math.cos(Math.PI * x - phase / 2) ** 2;
}

/** Diameter in metres of the circle through which a field `b` (tesla) carries flux h/|q|. */
export function fluxQuantumDiameter(b: number, charge: number): number {
  return 2 * Math.sqrt(fluxQuantum(charge) / (Math.PI * b));
}

export { ELEMENTARY_CHARGE };
