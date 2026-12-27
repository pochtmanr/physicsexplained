/**
 * FIG.06a and FIG.06c: two routes between the same two states, and the
 * published values of the mechanical equivalent of heat.
 */
import { g_SI } from "../constants";
import { DIATOMIC } from "./calorimetry";
import { firstLaw, heatFrom, type FirstLawAccount } from "./first-law";
import { JOULES_PER_CALORIE_15C, footPoundsToJoulesPerCalorie } from "./heat-from-work";

/** One mole of a diatomic gas in a rigid box, starting at room temperature. */
export const ROUTE_GAS = { moles: 1, startK: 300 } as const;

/** Change in internal energy of the gas for a rise in temperature, J: n C_V ΔT, whatever the route. */
export function energyRise(riseK: number): number {
  return ROUTE_GAS.moles * DIATOMIC.cv * riseK;
}

/**
 * The route that delivers the share `stirred` of the energy as stirring work
 * and the rest as heat. W is the work done by the gas, so stirring counts as
 * negative. A share above 1 stirs in more than is needed, and Q comes out
 * negative: the surplus must leave as heat.
 */
export function stirredRoute(riseK: number, stirred: number): FirstLawAccount {
  const deltaU = energyRise(riseK);
  const W = stirred === 0 ? 0 : -stirred * deltaU;
  return firstLaw(heatFrom(deltaU, W), W);
}

export type EnergyAuthor = "mayer" | "joule" | "colding" | "helmholtz" | "clausius";

export interface EnergyPublication {
  key: string;
  author: EnergyAuthor;
  /** When it was read or printed, as a decimal year. */
  year: number;
  /** The mechanical equivalent it gave, J/cal; null when it gave none of its own. */
  value: number | null;
}

/** A height in metres from which water must fall to warm by 1 °C, as J/cal. */
export function fallMetresToJoulesPerCalorie(metres: number): number {
  return (metres * g_SI) / 1000;
}

/**
 * Mayer: Ann. Chem. Pharm. 43, 233 (May 1842), 365 m. Joule: British
 * Association, Cork, 21 August 1843, 838 foot-pounds; Royal Society, 20 June
 * 1844, 798; British Association, Cambridge, June 1845, 890; Oxford, June
 * 1847, 781.5; Phil. Trans. 140, 61 (1850), 772.692. Colding: Royal Danish
 * Academy, 1843, no value; Copenhagen meeting of 1847, 3.7 J/cal as converted
 * by H. Kragh, RePoSS 4 (2009). Helmholtz: Berlin, 23 July 1847, quotes Joule.
 * Clausius: Ann. Phys. 79 (1850), the function U.
 */
export const ENERGY_PUBLICATIONS: readonly EnergyPublication[] = [
  { key: "mayer1842", author: "mayer", year: 1842.4, value: fallMetresToJoulesPerCalorie(365) },
  { key: "joule1843", author: "joule", year: 1843.6, value: footPoundsToJoulesPerCalorie(838) },
  { key: "colding1843", author: "colding", year: 1843.8, value: null },
  { key: "joule1844", author: "joule", year: 1844.5, value: footPoundsToJoulesPerCalorie(798) },
  { key: "joule1845", author: "joule", year: 1845.5, value: footPoundsToJoulesPerCalorie(890) },
  { key: "joule1847", author: "joule", year: 1847.5, value: footPoundsToJoulesPerCalorie(781.5) },
  { key: "colding1847", author: "colding", year: 1847.5, value: 3.7 },
  { key: "helmholtz1847", author: "helmholtz", year: 1847.6, value: null },
  { key: "joule1850", author: "joule", year: 1850, value: footPoundsToJoulesPerCalorie(772.692) },
  { key: "clausius1850", author: "clausius", year: 1850.2, value: null },
];

/** How far a published value lies from today's 15 °C calorie, as a fraction. */
export function errorAgainstToday(value: number): number {
  return value / JOULES_PER_CALORIE_15C - 1;
}
