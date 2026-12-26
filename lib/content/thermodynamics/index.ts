// Thermodynamics branch content modules, one file per topic so parallel work on
// different topics never touches the same file. The shared registry
// (equations.ts) spreads these in.
import type { Equation } from "../types";
import * as whatIsTemperature from "./what-is-temperature";
import * as heatAndCaloric from "./heat-and-the-caloric-theory";
import * as heatCapacity from "./heat-capacity-and-calorimetry";
import * as phaseChanges from "./phase-changes-and-latent-heat";
import * as idealGasLaw from "./the-ideal-gas-law";
import * as molecularCollisions from "./pressure-from-molecular-collisions";
import * as maxwellBoltzmann from "./the-maxwell-boltzmann-distribution";
import * as equipartition from "./equipartition-and-degrees-of-freedom";
import * as brownianMotion from "./brownian-motion";
import * as firstLaw from "./internal-energy-and-the-first-law";
import * as workAndPv from "./work-and-pv-diagrams";
import * as isothermalAdiabatic from "./isothermal-and-adiabatic-processes";
import * as heatEngines from "./heat-engines-and-carnot";
import * as secondLaw from "./the-second-law";
import * as entropy from "./entropy-and-the-clausius-inequality";
import * as microstates from "./microstates-and-macrostates";
import * as boltzmannEntropy from "./boltzmanns-entropy-formula";
import * as arrowOfTime from "./the-arrow-of-time";
import * as partitionFunction from "./the-partition-function";
import * as freeEnergies from "./free-energies-and-maxwells-demon";
import * as fluctuations from "./fluctuations-and-dissipation";
import * as clausiusClapeyron from "./the-clausius-clapeyron-relation";
import * as criticalPhenomena from "./critical-phenomena-and-universality";
import * as isingModel from "./the-ising-model";
import * as refrigerators from "./refrigerators-and-heat-pumps";
import * as absoluteZero from "./the-approach-to-absolute-zero";
import * as thirdLaw from "./the-third-law";

export { whatIsTemperature, heatAndCaloric, heatCapacity, phaseChanges };

const TOPICS = [
  whatIsTemperature,
  heatAndCaloric,
  heatCapacity,
  phaseChanges,
  idealGasLaw,
  molecularCollisions,
  maxwellBoltzmann,
  equipartition,
  brownianMotion,
  firstLaw,
  workAndPv,
  isothermalAdiabatic,
  heatEngines,
  secondLaw,
  entropy,
  microstates,
  boltzmannEntropy,
  arrowOfTime,
  partitionFunction,
  freeEnergies,
  fluctuations,
  clausiusClapeyron,
  criticalPhenomena,
  isingModel,
  refrigerators,
  absoluteZero,
  thirdLaw,
];

export const THERMODYNAMICS_EQUATIONS: readonly Equation[] = TOPICS.flatMap((topic) => topic.equations);
