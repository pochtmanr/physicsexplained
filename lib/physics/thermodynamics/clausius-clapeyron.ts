/**
 * FIG.25 THE CLAUSIUS–CLAPEYRON RELATION — the relation and its integrated form.
 *
 *     dP/dT = L / (T · ΔV)
 *
 * L is the latent heat taken in on crossing the line and ΔV the change of
 * volume, both for the same amount of substance. For liquid → vapour, with an
 * ideal vapour, no volume for the liquid and a constant L, it integrates to
 * ln P = const − L/RT; solved for T that gives the boiling point at any
 * pressure (FIG.25b).
 *
 * The coexistence lines themselves come from measured data in
 * `phase-diagram.ts`; the figures' other helpers are in
 * `clausius-clapeyron-figures.ts`. SI units: J, mol, m³, K, Pa.
 */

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
 * around −1.35×10⁷ Pa/K: to lower the melting point by one kelvin takes about
 * 133 atmospheres.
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

/** A place marked in FIG.25b. The name is a string key of `scenes.boilingAltitude.sites`. */
export interface BoilingSite {
  key: "everest" | "baseCamp" | "laPaz" | "denver" | "sea" | "deadSea";
  /** Elevation above sea level, m. */
  elevationM: number;
}

/** High to low. The boiling points are computed, not stored. */
export const BOILING_SITES: readonly BoilingSite[] = [
  { key: "everest", elevationM: 8848 },
  { key: "baseCamp", elevationM: 5364 },
  { key: "laPaz", elevationM: 3640 },
  { key: "denver", elevationM: 1609 },
  { key: "sea", elevationM: 0 },
  { key: "deadSea", elevationM: -430 },
];
