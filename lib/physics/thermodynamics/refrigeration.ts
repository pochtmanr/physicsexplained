/**
 * FIG.25 REFRIGERATORS AND HEAT PUMPS — pure-TS helpers.
 *
 * Jacob Perkins, London, 1834: the first practical vapour-compression
 * refrigerator. Run a heat engine backwards — pay work, and heat flows from
 * cold to hot. The second law does not forbid the transfer; it charges for it.
 *
 * A refrigerator absorbs Q_c from a cold reservoir at T_c, takes in work W,
 * and rejects Q_h = Q_c + W to a hot reservoir at T_h. The figure of merit is
 * the coefficient of performance — heat moved per unit work:
 *
 *   COP_fridge = Q_c/W  ≤  T_c/(T_h − T_c),
 *   COP_pump   = Q_h/W  ≤  T_h/(T_h − T_c).
 *
 * Both ceilings are reached only by the reversible (Carnot) cycle, and both
 * routinely exceed 1 — a heat pump is not making energy, it is relocating it.
 *
 * Reuses `carnot.ts` for the cycle geometry (FIG.08, session 3) and shares the
 * P–V point type with `pv-plot.ts` (session 2). Temperatures are absolute
 * (kelvin), heats and work are joules. React-free, typed.
 */

import {
  R_GAS,
  carnotHeats,
  carnotPVPath,
  carnotCycleStates,
  type CarnotParams,
  type CarnotState,
  type PVPoint,
} from "./carnot";

export { R_GAS };
export type { CarnotParams, CarnotState, PVPoint };

/**
 * Carnot ceiling on a refrigerator's coefficient of performance:
 * COP = T_c/(T_h − T_c), with both temperatures in kelvin.
 *
 * The ceiling diverges as T_h → T_c (moving heat across no gradient is free)
 * and collapses toward 0 as T_c → 0 — the first hint of the third law.
 *
 * @param tHot hot-reservoir (kitchen) temperature, K
 * @param tCold cold-reservoir (freezer) temperature, K
 * @returns the maximum Q_c per unit work, a positive number
 * @throws RangeError unless 0 < tCold < tHot
 */
export function fridgeCOPCarnot(tHot: number, tCold: number): number {
  assertReservoirs(tHot, tCold);
  return tCold / (tHot - tCold);
}

/**
 * Carnot ceiling on a heat pump's coefficient of performance:
 * COP = T_h/(T_h − T_c).
 *
 * Always exceeds 1, and for typical domestic numbers (T_h = 293 K indoors,
 * T_c = 273 K outdoors) exceeds 14 in the reversible limit — the reason a heat
 * pump beats a resistive heater, which is pinned at exactly 1.
 *
 * @param tHot delivery (indoor) temperature, K
 * @param tCold source (outdoor) temperature, K
 * @throws RangeError unless 0 < tCold < tHot
 */
export function heatPumpCOPCarnot(tHot: number, tCold: number): number {
  assertReservoirs(tHot, tCold);
  return tHot / (tHot - tCold);
}

/**
 * The identity COP_pump = COP_fridge + 1, valid for any device (not only the
 * Carnot one), because Q_h = Q_c + W by the first law. The same box, viewed as
 * a fridge or as a heat pump, differs by exactly one unit of performance: the
 * work you paid also lands in the hot room as heat.
 */
export function pumpCOPFromFridgeCOP(copFridge: number): number {
  if (copFridge < 0) throw new RangeError("COP must be non-negative");
  return copFridge + 1;
}

/** Energy accounting for one reverse-Carnot (refrigeration) cycle. */
export interface RefrigerationHeats {
  /** Heat lifted out of the cold reservoir, J (> 0). */
  qCold: number;
  /** Heat dumped into the hot reservoir, J (> 0), equal to qCold + workIn. */
  qHot: number;
  /** Work supplied to the cycle, J (> 0). */
  workIn: number;
  /** Q_c/W — the refrigerator's coefficient of performance. */
  copFridge: number;
  /** Q_h/W — the same cycle read as a heat pump. */
  copPump: number;
}

/**
 * Heat and work for a Carnot cycle traversed counter-clockwise.
 *
 * The magnitudes are those of the forward engine — the same four reversible
 * legs exchange the same heats — but every arrow reverses: the cycle now
 * *absorbs* Q_c on the cold isotherm, *rejects* Q_h on the hot one, and
 * *consumes* W = Q_h − Q_c instead of producing it. That sign flip is the
 * whole of refrigeration.
 *
 * The COPs come out equal to the temperature ceilings by construction, which
 * is the point the scene makes: the readout and the formula cannot disagree.
 */
export function reverseCarnotHeats(params: CarnotParams): RefrigerationHeats {
  const forward = carnotHeats(params);
  const qCold = forward.qCold;
  const qHot = forward.qHot;
  const workIn = forward.work;
  return {
    qCold,
    qHot,
    workIn,
    copFridge: qCold / workIn,
    copPump: qHot / workIn,
  };
}

/**
 * The closed P–V path of the refrigeration cycle, sampled for drawing and
 * ordered counter-clockwise (the reverse of `carnotPVPath`). Drawing an arrow
 * along consecutive samples therefore traces the fridge's direction of travel.
 */
export function reverseCarnotPVPath(
  params: CarnotParams,
  samplesPerLeg = 48,
): PVPoint[] {
  return carnotPVPath(params, samplesPerLeg).slice().reverse();
}

/**
 * The four corner states in refrigeration order — the forward Carnot corners
 * visited backwards, starting from the top of the hot isotherm:
 *
 *   1 → 4  adiabatic expansion           (T_h → T_c)
 *   4 → 3  isothermal expansion at T_c   (absorbs Q_c from the cold box)
 *   3 → 2  adiabatic compression         (T_c → T_h)
 *   2 → 1  isothermal compression at T_h (rejects Q_h to the kitchen)
 */
export function reverseCarnotStates(params: CarnotParams): [
  CarnotState,
  CarnotState,
  CarnotState,
  CarnotState,
] {
  const [s1, s2, s3, s4] = carnotCycleStates(params);
  return [s1, s4, s3, s2];
}

/**
 * The work needed to lift a given heat load, W = Q_c/COP.
 *
 * @param qCold heat to be removed from the cold space, J
 * @param cop the device's actual coefficient of performance (> 0)
 */
export function workToLiftHeat(qCold: number, cop: number): number {
  if (cop <= 0) throw new RangeError("COP must be positive");
  if (qCold < 0) throw new RangeError("heat load must be non-negative");
  return qCold / cop;
}

/**
 * Second-law efficiency: what fraction of the Carnot ceiling a real device
 * achieves. Domestic refrigerators land near 0.4–0.5; good heat pumps reach
 * 0.5–0.6. A value above 1 would violate the second law.
 */
export function secondLawEfficiency(
  copActual: number,
  copCarnot: number,
): number {
  if (copCarnot <= 0) throw new RangeError("Carnot COP must be positive");
  return copActual / copCarnot;
}

/**
 * A real fridge or heat pump reaches only a fraction of its reversible
 * ceiling — compressor irreversibility, throttling (a wide-open irreversible
 * expansion), finite temperature differences at both exchangers, and motor
 * losses. This is the ~0.5 factor the comparison bars use.
 */
export const REAL_DEVICE_FRACTION = 0.5;

/** Estimated real-world COP: a fixed fraction of the Carnot ceiling. */
export function realisticCOP(
  copCarnot: number,
  fraction: number = REAL_DEVICE_FRACTION,
): number {
  if (fraction <= 0 || fraction > 1) {
    throw new RangeError("fraction must lie in (0, 1]");
  }
  return copCarnot * fraction;
}

// ── The vapour-compression cycle ──────────────────────────────────────────

/** Which of the four components the working fluid is passing through. */
export type VapourStage =
  | "compressor"
  | "condenser"
  | "throttle"
  | "evaporator";

/** One leg of the vapour-compression loop, as the schematic scene draws it. */
export interface VapourStageInfo {
  stage: VapourStage;
  /** Display name. */
  label: string;
  /** Phase of the refrigerant on entering this component. */
  phaseIn: "vapour" | "liquid" | "mixture";
  /** Phase on leaving it. */
  phaseOut: "vapour" | "liquid" | "mixture";
  /** Representative fluid temperature entering the component, °C. */
  tInC: number;
  /** Representative fluid temperature leaving it, °C. */
  tOutC: number;
  /** What this component does, in one sentence. */
  note: string;
}

/**
 * A representative domestic R-600a (isobutane) fridge loop: freezer at −18 °C,
 * kitchen at 25 °C. The temperatures are the standard textbook ballpark, not a
 * manufacturer's data sheet — the teaching point is the pattern, not the digits.
 *
 * The two phase changes do the thermal heavy lifting: evaporating the liquid
 * absorbs its latent heat from inside the box, condensing the vapour dumps that
 * latent heat out the back. Latent heat per kilogram dwarfs what sensible
 * heating of a gas could carry, which is why every real fridge boils something.
 */
export const VAPOUR_COMPRESSION_STAGES: readonly VapourStageInfo[] = [
  {
    stage: "compressor",
    label: "Compressor",
    phaseIn: "vapour",
    phaseOut: "vapour",
    tInC: -25,
    tOutC: 60,
    note: "The only place work enters. Squeezing the cold low-pressure vapour raises its pressure and its temperature above the kitchen's, so heat can flow out of it.",
  },
  {
    stage: "condenser",
    label: "Condenser",
    phaseIn: "vapour",
    phaseOut: "liquid",
    tInC: 60,
    tOutC: 40,
    note: "The black coil behind the fridge. The hot vapour, now above room temperature, condenses to liquid and releases its latent heat into the kitchen — this is Q_h.",
  },
  {
    stage: "throttle",
    label: "Throttle valve",
    phaseIn: "liquid",
    phaseOut: "mixture",
    tInC: 40,
    tOutC: -25,
    note: "A narrow capillary. The liquid expands through it with no work extracted — a Joule–Thomson drop that flashes part of it to vapour and plunges the temperature below the freezer's.",
  },
  {
    stage: "evaporator",
    label: "Evaporator",
    phaseIn: "mixture",
    phaseOut: "vapour",
    tInC: -25,
    tOutC: -25,
    note: "The coil inside the cold box. The remaining liquid boils, drinking its latent heat out of the food — this is Q_c — and leaves as vapour for the compressor.",
  },
];

/** A class of refrigerant, with the environmental accounting that sank it. */
export interface RefrigerantClass {
  /** Registry key. */
  key: "cfc" | "hfc" | "co2";
  /** Display name. */
  label: string;
  /** Representative compound. */
  example: string;
  /** Years in mainstream domestic use. */
  era: string;
  /** Ozone-depletion potential, relative to CFC-11 = 1. */
  odp: number;
  /** 100-year global-warming potential, relative to CO₂ = 1. */
  gwp: number;
  /** The one-line story. */
  note: string;
}

/**
 * The three refrigerant generations the scene toggles between. The numbers are
 * the standard ODP/GWP figures used by the Montreal Protocol assessments: each
 * generation fixed the previous one's headline problem and revealed the next.
 */
export const REFRIGERANT_CLASSES: readonly RefrigerantClass[] = [
  {
    key: "cfc",
    label: "CFC",
    example: "R-12 (Freon, CCl₂F₂)",
    era: "1930–1994",
    odp: 1.0,
    gwp: 10900,
    note: "Midgley's 1928 miracle: non-toxic, non-flammable, wonderfully stable. That stability let it drift intact to the stratosphere, where UV cracks off chlorine and each atom catalytically destroys ~100,000 ozone molecules. Banned by the Montreal Protocol.",
  },
  {
    key: "hfc",
    label: "HFC",
    example: "R-134a (CH₂FCF₃)",
    era: "1994–2020s",
    odp: 0,
    gwp: 1430,
    note: "No chlorine, so no ozone damage — the Montreal replacement. But it is a greenhouse gas 1,430× more potent than CO₂ per kilogram, which is why the 2016 Kigali Amendment now phases it down too.",
  },
  {
    key: "co2",
    label: "CO₂ / HC",
    example: "R-744 (CO₂) or R-600a (isobutane)",
    era: "2000s–",
    odp: 0,
    gwp: 1,
    note: "Back to natural working fluids. Isobutane runs in most new domestic fridges (mildly flammable, tiny charge); CO₂ runs transcritical in supermarkets and heat pumps. Both undo Midgley's chemistry by abandoning it.",
  },
];

/** Look up a refrigerant class by key. */
export function refrigerantByKey(key: RefrigerantClass["key"]): RefrigerantClass {
  const found = REFRIGERANT_CLASSES.find((r) => r.key === key);
  if (!found) throw new RangeError(`unknown refrigerant class: ${key}`);
  return found;
}

// ── internals ─────────────────────────────────────────────────────────────

function assertReservoirs(tHot: number, tCold: number): void {
  if (tCold <= 0 || tHot <= 0) {
    throw new RangeError("temperatures must be positive (kelvin)");
  }
  if (tCold >= tHot) {
    throw new RangeError("require tCold < tHot");
  }
}
