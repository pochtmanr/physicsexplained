// Thermodynamics branch content modules, one file per topic so parallel work on
// different topics never touches the same file. The shared registries
// (figure-guides.ts, equations.ts, problems.ts) spread these in.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import * as whatIsTemperature from "./what-is-temperature";
import * as heatAndCaloric from "./heat-and-the-caloric-theory";
import * as heatCapacity from "./heat-capacity-and-calorimetry";
import * as howHeatTravels from "./how-heat-travels";
import * as phaseChanges from "./phase-changes-and-latent-heat";
import * as firstLaw from "./internal-energy-and-the-first-law";
import * as workAndPv from "./work-and-pv-diagrams";
import * as isothermalAdiabatic from "./isothermal-and-adiabatic-processes";
import * as heatEngines from "./heat-engines-and-carnot";
import * as engineCycles from "./engine-cycles";
import * as secondLaw from "./the-second-law";
import * as entropy from "./entropy-and-the-clausius-inequality";
import * as microstates from "./microstates-and-macrostates";
import * as boltzmannEntropy from "./boltzmanns-entropy-formula";
import * as arrowOfTime from "./the-arrow-of-time";
import * as idealGasLaw from "./the-ideal-gas-law";
import * as molecularCollisions from "./pressure-from-molecular-collisions";
import * as maxwellBoltzmann from "./the-maxwell-boltzmann-distribution";
import * as equipartition from "./equipartition-and-degrees-of-freedom";
import * as brownianMotion from "./brownian-motion";
import * as partitionFunction from "./the-partition-function";
import * as freeEnergies from "./free-energies-and-maxwells-demon";
import * as fluctuations from "./fluctuations-and-dissipation";
import * as boseAndFermiStatistics from "./bose-and-fermi-statistics";
import * as clausiusClapeyron from "./the-clausius-clapeyron-relation";
import * as criticalPhenomena from "./critical-phenomena-and-universality";
import * as isingModel from "./the-ising-model";
import * as refrigerators from "./refrigerators-and-heat-pumps";
import * as absoluteZero from "./the-approach-to-absolute-zero";
import * as thirdLaw from "./the-third-law";
import * as boseEinsteinCondensation from "./bose-einstein-condensation";
import * as thermodynamicsOfTheUniverse from "./thermodynamics-of-the-universe";
import * as thermodynamicsMeetsLife from "./thermodynamics-meets-life";
import * as dictionaryM11 from "./dictionary-m1-1";
import * as dictionaryM12 from "./dictionary-m1-2";
import * as dictionaryM13 from "./dictionary-m1-3";
import * as dictionaryM14 from "./dictionary-m1-4";
import * as dictionaryM15 from "./dictionary-m1-5";
import * as dictionaryM21 from "./dictionary-m2-1";
import * as dictionaryM22 from "./dictionary-m2-2";
import * as dictionaryM23 from "./dictionary-m2-3";
import * as dictionaryM24 from "./dictionary-m2-4";
import * as dictionaryM31 from "./dictionary-m3-1";
import * as dictionaryM32 from "./dictionary-m3-2";
import * as dictionaryM33 from "./dictionary-m3-3";
import * as dictionaryM41 from "./dictionary-m4-1";
import * as dictionaryM42 from "./dictionary-m4-2";
import * as dictionaryM43 from "./dictionary-m4-3";
import * as dictionaryM44 from "./dictionary-m4-4";
import * as dictionaryM51 from "./dictionary-m5-1";
import * as dictionaryM52 from "./dictionary-m5-2";
import * as dictionaryM53 from "./dictionary-m5-3";
import * as dictionaryM54 from "./dictionary-m5-4";
import * as dictionaryM55 from "./dictionary-m5-5";
import * as dictionaryM61 from "./dictionary-m6-1";
import * as dictionaryM62 from "./dictionary-m6-2";
import * as dictionaryM63 from "./dictionary-m6-3";
import * as dictionaryM71 from "./dictionary-m7-1";
import * as dictionaryM72 from "./dictionary-m7-2";
import * as dictionaryM73 from "./dictionary-m7-3";
import * as dictionaryM74 from "./dictionary-m7-4";
import * as dictionaryM8a1 from "./dictionary-m8a-1";
import * as dictionaryM8a2 from "./dictionary-m8a-2";
import * as dictionaryM8a3 from "./dictionary-m8a-3";
import * as dictionaryM8b1 from "./dictionary-m8b-1";
import * as dictionaryM8b2 from "./dictionary-m8b-2";

export { whatIsTemperature, heatAndCaloric, heatCapacity, howHeatTravels, phaseChanges, firstLaw, workAndPv, isothermalAdiabatic, heatEngines, engineCycles, secondLaw, entropy, microstates, boltzmannEntropy, arrowOfTime, idealGasLaw, molecularCollisions, maxwellBoltzmann, equipartition, brownianMotion, partitionFunction, freeEnergies, fluctuations, boseAndFermiStatistics, clausiusClapeyron, criticalPhenomena, isingModel, refrigerators, absoluteZero, thirdLaw, boseEinsteinCondensation, thermodynamicsOfTheUniverse, thermodynamicsMeetsLife };

/** Every topic of the branch, in reading order. */
const TOPICS = [
  whatIsTemperature,
  heatAndCaloric,
  heatCapacity,
  howHeatTravels,
  phaseChanges,
  firstLaw,
  workAndPv,
  isothermalAdiabatic,
  heatEngines,
  engineCycles,
  secondLaw,
  entropy,
  microstates,
  boltzmannEntropy,
  arrowOfTime,
  idealGasLaw,
  molecularCollisions,
  maxwellBoltzmann,
  equipartition,
  brownianMotion,
  partitionFunction,
  freeEnergies,
  fluctuations,
  boseAndFermiStatistics,
  clausiusClapeyron,
  criticalPhenomena,
  isingModel,
  refrigerators,
  absoluteZero,
  thirdLaw,
  boseEinsteinCondensation,
  thermodynamicsOfTheUniverse,
  thermodynamicsMeetsLife,
];

const DICTIONARY = [
  dictionaryM11,
  dictionaryM12,
  dictionaryM13,
  dictionaryM14,
  dictionaryM15,
  dictionaryM21,
  dictionaryM22,
  dictionaryM23,
  dictionaryM24,
  dictionaryM31,
  dictionaryM32,
  dictionaryM33,
  dictionaryM41,
  dictionaryM42,
  dictionaryM43,
  dictionaryM44,
  dictionaryM51,
  dictionaryM52,
  dictionaryM53,
  dictionaryM54,
  dictionaryM55,
  dictionaryM61,
  dictionaryM62,
  dictionaryM63,
  dictionaryM71,
  dictionaryM72,
  dictionaryM73,
  dictionaryM74,
  dictionaryM8a1,
  dictionaryM8a2,
  dictionaryM8a3,
  dictionaryM8b1,
  dictionaryM8b2,
];

export const THERMODYNAMICS_GUIDES: Readonly<Record<string, FigureGuide>> = Object.assign(
  {},
  ...[...TOPICS, ...DICTIONARY].map((part) => part.guides),
);
export const THERMODYNAMICS_EQUATIONS: readonly Equation[] = TOPICS.flatMap((topic) => topic.equations);
export const THERMODYNAMICS_PROBLEMS: readonly Problem[] = TOPICS.flatMap((topic) => topic.problems);
