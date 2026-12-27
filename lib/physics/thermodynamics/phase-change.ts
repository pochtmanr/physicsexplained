/**
 * FIG.05 PHASE CHANGES AND LATENT HEAT — the thermal constants of water and
 * its heating curve.
 *
 * Pour heat steadily into ice below freezing and the temperature traces five
 * legs: ice warming, the melting plateau, water warming, the boiling plateau,
 * steam warming. On the plateaus the temperature stands still while heat keeps
 * arriving: 334 kJ/kg to melt, 2260 kJ/kg to boil at 1 atm.
 *
 * The file also holds the triple and critical points of water and CO₂ that
 * `clausius-clapeyron.ts` reads. The coexistence lines themselves are in
 * `phase-diagram.ts` (measured correlations); the two-point fits that used to
 * live here put boiling at 1 atm near 107 °C and were removed.
 *
 * React-free, typed. SI units: J, kg, K, Pa. Heating-curve temperatures are in °C.
 */

// ── Water thermal properties (heating curve) ────────────────────────────────

/** Specific heat of ice, J/(kg·K). */
export const C_ICE = 2090;
/** Specific heat of liquid water, J/(kg·K). */
export const C_WATER = 4186;
/** Specific heat of steam, J/(kg·K). */
export const C_STEAM = 2010;
/** Latent heat of fusion of water, J/kg. */
export const L_FUSION = 334_000;
/** Latent heat of vaporisation of water, J/kg. */
export const L_VAPORISATION = 2_260_000;
/** Melting point of water at 1 atm, °C. */
export const MELT_C = 0;
/** Boiling point of water at 1 atm, °C. */
export const BOIL_C = 100;

/** Whether a heating-curve segment changes temperature or phase. */
export type SegmentKind = "sensible" | "latent";

/** One leg of the heating curve, in cumulative-heat coordinates. */
export interface HeatingSegment {
  /** Human label, e.g. "ice warming" or "melting". */
  name: string;
  kind: SegmentKind;
  /** Cumulative heat at the segment's start / end, J. */
  qStart: number;
  qEnd: number;
  /** Temperature at the segment's start / end, °C (equal across a plateau). */
  tStart: number;
  tEnd: number;
}

/**
 * Build the five-region H₂O heating curve for a given mass, from a starting
 * temperature below freezing up through superheated steam.
 *
 * @param massKg mass of water substance, kg (> 0)
 * @param startC starting temperature, °C (default −20; must be < 0 for the full
 *   five-region curve, but any value < BOIL_C is accepted)
 * @param endC final steam temperature, °C (default 120; must be > 100)
 * @returns ordered segments with cumulative-heat breakpoints
 * @throws RangeError for non-positive mass or an out-of-order range
 */
export function heatingCurve(
  massKg: number,
  startC = -20,
  endC = 120,
): HeatingSegment[] {
  if (massKg <= 0) throw new RangeError("mass must be positive");
  if (startC >= MELT_C || endC <= BOIL_C) {
    throw new RangeError("need startC < 0 °C and endC > 100 °C");
  }

  const segs: HeatingSegment[] = [];
  let q = 0;
  const push = (
    name: string,
    kind: SegmentKind,
    dq: number,
    tStart: number,
    tEnd: number,
  ) => {
    segs.push({ name, kind, qStart: q, qEnd: q + dq, tStart, tEnd });
    q += dq;
  };

  // 1. ice warming startC → 0 °C
  push("ice warming", "sensible", massKg * C_ICE * (MELT_C - startC), startC, MELT_C);
  // 2. melting plateau at 0 °C
  push("melting", "latent", massKg * L_FUSION, MELT_C, MELT_C);
  // 3. water warming 0 → 100 °C
  push("water warming", "sensible", massKg * C_WATER * (BOIL_C - MELT_C), MELT_C, BOIL_C);
  // 4. vaporisation plateau at 100 °C
  push("boiling", "latent", massKg * L_VAPORISATION, BOIL_C, BOIL_C);
  // 5. steam warming 100 → endC
  push("steam warming", "sensible", massKg * C_STEAM * (endC - BOIL_C), BOIL_C, endC);

  return segs;
}

/** Total heat to traverse the whole curve, J. */
export function totalHeat(segments: readonly HeatingSegment[]): number {
  return segments.length === 0 ? 0 : segments[segments.length - 1].qEnd;
}

/**
 * Temperature at a given cumulative heat Q along a heating curve. Linear within
 * each sensible segment; flat across each latent plateau. Q is clamped to the
 * curve's range.
 *
 * @param segments curve from {@link heatingCurve}
 * @param q cumulative heat, J
 * @returns temperature, °C
 */
export function temperatureAtHeat(
  segments: readonly HeatingSegment[],
  q: number,
): number {
  if (segments.length === 0) throw new Error("empty heating curve");
  const qMax = totalHeat(segments);
  const qq = Math.max(0, Math.min(q, qMax));
  for (const s of segments) {
    if (qq <= s.qEnd) {
      if (s.kind === "latent" || s.qEnd === s.qStart) return s.tStart;
      const frac = (qq - s.qStart) / (s.qEnd - s.qStart);
      return s.tStart + frac * (s.tEnd - s.tStart);
    }
  }
  return segments[segments.length - 1].tEnd;
}

// ── Latent-heat bookkeeping ─────────────────────────────────────────────────

/** Heat to melt a mass at its melting point (no temperature change), J. */
export function energyToMelt(massKg: number, latentFusion = L_FUSION): number {
  if (massKg < 0) throw new RangeError("mass must be ≥ 0");
  return massKg * latentFusion;
}

/** Heat to vaporise a mass at its boiling point, J. */
export function energyToVaporise(
  massKg: number,
  latentVaporisation = L_VAPORISATION,
): number {
  if (massKg < 0) throw new RangeError("mass must be ≥ 0");
  return massKg * latentVaporisation;
}

// ── Landmarks of the P–T diagram ────────────────────────────────────────────

/** A point on the P–T plane. */
export interface PTPoint {
  /** Temperature, K. */
  tempK: number;
  /** Pressure, Pa. */
  pressurePa: number;
}

/** The three condensed/vapour phases (supercritical reported separately). */
export type Phase = "solid" | "liquid" | "vapor" | "supercritical";

/** A substance's phase-diagram landmarks and the sign of its melting line. */
export interface PhaseDiagramModel {
  name: string;
  triplePoint: PTPoint;
  criticalPoint: PTPoint;
  /** Sign of the solid–liquid boundary slope dP/dT: −1 for water, +1 normal. */
  fusionSlopeSign: 1 | -1;
}

/** Water: anomalous negative-slope melting line (ice is less dense than water). */
export const WATER: PhaseDiagramModel = {
  name: "Water",
  triplePoint: { tempK: 273.16, pressurePa: 611.657 },
  criticalPoint: { tempK: 647.096, pressurePa: 22.064e6 },
  fusionSlopeSign: -1,
};

/** Carbon dioxide: normal positive-slope melting line. */
export const CO2: PhaseDiagramModel = {
  name: "CO₂",
  triplePoint: { tempK: 216.58, pressurePa: 5.185e5 },
  criticalPoint: { tempK: 304.13, pressurePa: 7.375e6 },
  fusionSlopeSign: 1,
};
