/**
 * FIG.22 THE CLAUSIUS–CLAPEYRON RELATION — pure-TS helpers.
 *
 * Clapeyron wrote the relation down in 1834 as an engineering formula; Clausius
 * re-derived it from the second law two decades later. It answers one question:
 * given that two phases coexist at some (T, P), which way does that coexistence
 * point move when you change the temperature?
 *
 *     dP/dT = L / (T · ΔV)
 *
 * L is the latent heat absorbed crossing the boundary and ΔV the volume change.
 * Both are measurable in a lab, so the slope of every line on a phase diagram is
 * fixed by calorimetry — no microscopic model required. Two consequences drive
 * this module:
 *
 * 1. **The water anomaly.** Ice is less dense than liquid water, so melting has
 *    ΔV < 0 and therefore dP/dT < 0: water's solid–liquid line leans *left*.
 *    Squeeze ice and it melts. Nearly every other substance (CO₂ included) has
 *    ΔV > 0 and a line that leans right.
 *
 * 2. **The vapour-pressure curve.** For liquid → vapour, ΔV ≈ V_gas = RT/P
 *    (the vapour is ~1000× the liquid's volume), which turns the relation into
 *    d(ln P)/dT = L/(RT²) and integrates to the Clausius–Clapeyron equation
 *    ln P ≈ const − L/RT. Vapour pressure climbs exponentially with T. Invert it
 *    and you get the boiling point at any ambient pressure — which is why water
 *    boils at ~70 °C on Everest and ~101.5 °C at the Dead Sea.
 *
 * This module extends `phase-change.ts` (session 1, FIG.04): that file owns the
 * substance landmarks (WATER, CO2 triple/critical points) and the two-anchor
 * boundary fit used to draw a schematic diagram. Here we work from *measured*
 * latent heats instead, which is what the relation actually asserts. React-free,
 * typed. SI units throughout: J, mol, m³, K, Pa.
 */

import { CO2, WATER, type PhaseDiagramModel, type PTPoint } from "./phase-change";

// ── Constants ───────────────────────────────────────────────────────────────

/** Molar gas constant, J/(mol·K). */
export const R_GAS = 8.314462618;

/** Standard sea-level atmospheric pressure, Pa. */
export const P_ATM = 101_325;

/** Normal boiling point of water at 1 atm, K. */
export const T_BOIL_WATER = 373.15;

/** Molar enthalpy of vaporisation of water at its normal boiling point, J/mol. */
export const L_VAP_WATER_MOLAR = 40_650;

/** Molar enthalpy of fusion of water, J/mol. */
export const L_FUS_WATER_MOLAR = 6_010;

/**
 * Molar volume change on melting ice at 0 °C, m³/mol. **Negative** — this single
 * minus sign is the whole water anomaly. Liquid water is 18.0153 g in 18.02 cm³;
 * the same mass of ice occupies 19.65 cm³. Melting therefore *shrinks* the
 * substance by ≈1.63 cm³/mol.
 */
export const DV_FUS_WATER_MOLAR = -1.63e-6;

// ── The relation itself ─────────────────────────────────────────────────────

/**
 * The Clausius–Clapeyron relation: the slope of a coexistence curve on the P–T
 * plane.
 *
 *     dP/dT = L / (T · ΔV)
 *
 * @param latentMolar latent heat absorbed crossing the boundary, J/mol (> 0)
 * @param tempK temperature on the coexistence curve, K (> 0)
 * @param deltaVMolar volume change across the boundary, m³/mol — signed, and
 *   negative for the melting of water (see {@link DV_FUS_WATER_MOLAR})
 * @returns dP/dT along the curve, Pa/K — negative when `deltaVMolar` is
 * @throws RangeError for a non-positive temperature or zero volume change
 */
export function coexistenceSlope(
  latentMolar: number,
  tempK: number,
  deltaVMolar: number,
): number {
  if (tempK <= 0) throw new RangeError("temperature must be positive");
  if (deltaVMolar === 0) throw new RangeError("ΔV must be non-zero");
  return latentMolar / (tempK * deltaVMolar);
}

/**
 * The slope of water's solid–liquid line at its triple point, Pa/K. Comes out
 * around −1.35×10⁷ Pa/K: to depress the melting point by a single kelvin you
 * must apply roughly 135 atmospheres. The line is steep as well as backwards.
 */
export function waterFusionSlope(tempK = 273.16): number {
  return coexistenceSlope(L_FUS_WATER_MOLAR, tempK, DV_FUS_WATER_MOLAR);
}

/**
 * Melting-point depression of ice under an applied pressure, using the (nearly
 * constant) fusion slope.
 *
 *     ΔT ≈ ΔP / (dP/dT)
 *
 * @param pressurePa absolute pressure, Pa
 * @returns melting temperature, K — *below* 273.16 K for P above the triple
 *   point, the anomaly that lets pressure melt ice
 */
export function iceMeltingTemperature(pressurePa: number): number {
  const Tt = 273.16;
  const Pt = 611.657;
  return Tt + (pressurePa - Pt) / waterFusionSlope(Tt);
}

// ── The integrated vapour-pressure curve ────────────────────────────────────

/**
 * The integrated Clausius–Clapeyron equation for liquid–vapour coexistence,
 * assuming an ideal vapour, a negligible liquid volume, and a latent heat that
 * does not vary over the range:
 *
 *     ln(P/P₀) = −(L/R) · (1/T − 1/T₀)
 *
 * @param tempK temperature to evaluate at, K (> 0)
 * @param latentMolar molar latent heat of vaporisation, J/mol
 * @param refTempK anchor temperature, K (default: water's normal boiling point)
 * @param refPressurePa pressure at the anchor, Pa (default: 1 atm)
 * @returns saturated vapour pressure at `tempK`, Pa
 * @throws RangeError for a non-positive temperature
 */
export function vaporPressure(
  tempK: number,
  latentMolar = L_VAP_WATER_MOLAR,
  refTempK = T_BOIL_WATER,
  refPressurePa = P_ATM,
): number {
  if (tempK <= 0) throw new RangeError("temperature must be positive");
  const exponent = -(latentMolar / R_GAS) * (1 / tempK - 1 / refTempK);
  return refPressurePa * Math.exp(exponent);
}

/**
 * The inverse of {@link vaporPressure}: the temperature at which a liquid's
 * vapour pressure equals the ambient pressure — i.e. its boiling point.
 *
 *     T_b = 1 / (1/T₀ − (R/L) · ln(P/P₀))
 *
 * @param pressurePa ambient pressure, Pa (> 0)
 * @param latentMolar molar latent heat of vaporisation, J/mol
 * @param refTempK anchor temperature, K (default: water's normal boiling point)
 * @param refPressurePa pressure at the anchor, Pa (default: 1 atm)
 * @returns boiling temperature, K
 * @throws RangeError for a non-positive pressure
 */
export function boilingTemperature(
  pressurePa: number,
  latentMolar = L_VAP_WATER_MOLAR,
  refTempK = T_BOIL_WATER,
  refPressurePa = P_ATM,
): number {
  if (pressurePa <= 0) throw new RangeError("pressure must be positive");
  const inv =
    1 / refTempK - (R_GAS / latentMolar) * Math.log(pressurePa / refPressurePa);
  return 1 / inv;
}

// ── Altitude ────────────────────────────────────────────────────────────────

/**
 * Ambient pressure at an elevation, from the International Standard Atmosphere
 * barometric formula (valid through the troposphere, and extended slightly
 * below sea level for the Dead Sea and Death Valley):
 *
 *     P(h) = P₀ · (1 − 2.25577×10⁻⁵ · h)^5.25588
 *
 * @param elevationM elevation above sea level, m (negative below)
 * @returns ambient pressure, Pa
 */
export function pressureAtElevation(elevationM: number): number {
  const base = 1 - 2.25577e-5 * elevationM;
  if (base <= 0) throw new RangeError("elevation is out of the model's range");
  return P_ATM * Math.pow(base, 5.25588);
}

/**
 * Water's boiling point at an elevation — {@link pressureAtElevation} composed
 * with {@link boilingTemperature}. Everest's summit lands near 343 K (≈70 °C),
 * cool enough that an egg will not hard-boil and a pressure cooker becomes
 * mountaineering equipment rather than a convenience.
 *
 * @param elevationM elevation above sea level, m
 * @returns boiling temperature of water, K
 */
export function boilingTemperatureAtElevation(elevationM: number): number {
  return boilingTemperature(pressureAtElevation(elevationM));
}

/** A named place, its elevation, and the boiling point that follows. */
export interface BoilingSite {
  name: string;
  /** Elevation above sea level, m. */
  elevationM: number;
}

/**
 * The landmark elevations plotted by FIG.22b, ordered high → low. Boiling points
 * are not stored — they are computed live from Clausius–Clapeyron, which is the
 * whole point of the scene.
 */
export const BOILING_SITES: readonly BoilingSite[] = [
  { name: "Everest summit", elevationM: 8848 },
  { name: "Everest base camp", elevationM: 5364 },
  { name: "La Paz", elevationM: 3640 },
  { name: "Denver", elevationM: 1609 },
  { name: "Sea level", elevationM: 0 },
  { name: "Death Valley", elevationM: -86 },
  { name: "Dead Sea", elevationM: -430 },
];

// ── Coexistence curves for plotting ─────────────────────────────────────────

/** Which boundary of the phase diagram a curve traces. */
export type CoexistenceBranch = "sublimation" | "vaporization" | "fusion";

/**
 * A latent-heat model for one substance, in the molar units the relation wants.
 * `fusionSlopePaPerK` is the signed dP/dT of the solid–liquid line: negative for
 * water, positive for CO₂.
 */
export interface SubstanceModel {
  /** The phase-diagram landmarks (triple and critical points) from FIG.04. */
  diagram: PhaseDiagramModel;
  /** Molar latent heat of vaporisation, J/mol. */
  latentVaporMolar: number;
  /** Molar latent heat of sublimation, J/mol (= vaporisation + fusion). */
  latentSublimationMolar: number;
  /** Signed slope of the solid–liquid line, Pa/K. */
  fusionSlopePaPerK: number;
}

/** Water — note the negative fusion slope. */
export const WATER_MODEL: SubstanceModel = {
  diagram: WATER,
  latentVaporMolar: 40_650,
  latentSublimationMolar: 51_060,
  fusionSlopePaPerK: -1.35e7,
};

/** Carbon dioxide — a normal substance, with a positive fusion slope. */
export const CO2_MODEL: SubstanceModel = {
  diagram: CO2,
  latentVaporMolar: 15_326,
  latentSublimationMolar: 25_230,
  fusionSlopePaPerK: 4.6e7,
};

/**
 * Sample a coexistence curve for plotting, anchored on the triple point and
 * shaped by the measured latent heat.
 *
 * - `vaporization` runs from the triple point to the critical point.
 * - `sublimation` runs below the triple-point temperature (steeper, because the
 *   sublimation latent heat is larger by the latent heat of fusion).
 * - `fusion` is the near-vertical melting line, sampled in pressure and leaning
 *   by the sign of `fusionSlopePaPerK`.
 *
 * @param model substance
 * @param branch which boundary to trace
 * @param samples number of points (≥ 2)
 * @param maxPressurePa ceiling for the fusion line's pressure sweep, Pa
 * @returns points ordered along the curve
 */
export function coexistenceCurve(
  model: SubstanceModel,
  branch: CoexistenceBranch,
  samples = 120,
  maxPressurePa?: number,
): PTPoint[] {
  if (samples < 2) throw new RangeError("need at least 2 samples");
  const tp = model.diagram.triplePoint;
  const cp = model.diagram.criticalPoint;
  const out: PTPoint[] = [];

  if (branch === "vaporization") {
    for (let i = 0; i < samples; i++) {
      const T = tp.tempK + ((cp.tempK - tp.tempK) * i) / (samples - 1);
      out.push({
        tempK: T,
        pressurePa: vaporPressure(
          T,
          model.latentVaporMolar,
          tp.tempK,
          tp.pressurePa,
        ),
      });
    }
    return out;
  }

  if (branch === "sublimation") {
    const tMin = tp.tempK * 0.72;
    for (let i = 0; i < samples; i++) {
      const T = tMin + ((tp.tempK - tMin) * i) / (samples - 1);
      out.push({
        tempK: T,
        pressurePa: vaporPressure(
          T,
          model.latentSublimationMolar,
          tp.tempK,
          tp.pressurePa,
        ),
      });
    }
    return out;
  }

  // fusion: sweep pressure from the triple point up, tilting by the slope sign
  const pMax = maxPressurePa ?? cp.pressurePa * 4;
  for (let i = 0; i < samples; i++) {
    const P = tp.pressurePa + ((pMax - tp.pressurePa) * i) / (samples - 1);
    out.push({
      tempK: tp.tempK + (P - tp.pressurePa) / model.fusionSlopePaPerK,
      pressurePa: P,
    });
  }
  return out;
}

/**
 * Classify a (T, P) point for a {@link SubstanceModel}, using the latent-heat
 * curves above rather than FIG.04's two-anchor fit. Mirrors the phase names of
 * `classifyPhase` in `phase-change.ts` so scenes can share a colour map.
 *
 * @param model substance
 * @param point the state to classify
 * @returns the phase at that point
 */
export function classifyState(
  model: SubstanceModel,
  point: PTPoint,
): "solid" | "liquid" | "vapor" | "supercritical" {
  const { tempK: T, pressurePa: P } = point;
  const tp = model.diagram.triplePoint;
  const cp = model.diagram.criticalPoint;

  if (T >= cp.tempK && P >= cp.pressurePa) return "supercritical";

  if (T < tp.tempK) {
    const pSub = vaporPressure(
      T,
      model.latentSublimationMolar,
      tp.tempK,
      tp.pressurePa,
    );
    return P >= pSub ? "solid" : "vapor";
  }

  if (T >= cp.tempK) return "vapor";

  const pVap = vaporPressure(
    T,
    model.latentVaporMolar,
    tp.tempK,
    tp.pressurePa,
  );
  if (P < pVap) return "vapor";

  // Condensed. The melting line: T_melt(P) = T_t + (P − P_t)/slope.
  const tMelt = tp.tempK + (P - tp.pressurePa) / model.fusionSlopePaPerK;
  return T < tMelt ? "solid" : "liquid";
}
