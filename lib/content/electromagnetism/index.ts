// Electromagnetism content modules, one file per topic so parallel work on
// different topics never touches the same file. The shared registries
// (figure-guides.ts, equations.ts, problems.ts) spread these in.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import * as coulombsLaw from "./coulombs-law";
import * as electricField from "./the-electric-field";
import * as gaussLaw from "./gauss-law";
import * as electricPotential from "./electric-potential";
import * as capacitance from "./capacitance-and-field-energy";
import * as conductors from "./conductors-and-shielding";
import * as methodOfImages from "./method-of-images";
import * as dictionaryElectrostatics1 from "./dictionary-electrostatics-1";
import * as dictionaryElectrostatics2 from "./dictionary-electrostatics-2";
import * as dictionaryElectrostatics3 from "./dictionary-electrostatics-3";
import * as dictionaryElectrostatics4 from "./dictionary-electrostatics-4";
import * as dictionaryElectrostatics5 from "./dictionary-electrostatics-5";
import * as dictionaryElectrostatics6 from "./dictionary-electrostatics-6";
import { equations as fieldsInMatterEquations } from "./equations-fields-in-matter";
import { equations as magnetostaticsEquations } from "./equations-magnetostatics";
import { equations as magnetismInMatterEquations } from "./equations-magnetism-in-matter";
import { equations as inductionEquations } from "./equations-induction";
import { equations as circuitsEquations } from "./equations-circuits";
import { equations as maxwellEquations } from "./equations-maxwell";
import { equations as emWavesVacuumEquations } from "./equations-em-waves-vacuum";
import { equations as opticsEquations } from "./equations-optics";
import { equations as radiationEquations } from "./equations-radiation";
import { equations as emRelativityEquations } from "./equations-em-relativity";
import { equations as foundationsEquations } from "./equations-foundations";

export { coulombsLaw, electricField, gaussLaw, electricPotential, capacitance, conductors, methodOfImages };

const TOPICS = [coulombsLaw, electricField, gaussLaw, electricPotential, capacitance, conductors, methodOfImages];
const PARTS = [...TOPICS, dictionaryElectrostatics1, dictionaryElectrostatics2, dictionaryElectrostatics3, dictionaryElectrostatics4, dictionaryElectrostatics5, dictionaryElectrostatics6];

export const ELECTROMAGNETISM_GUIDES: Readonly<Record<string, FigureGuide>> = Object.assign(
  {},
  ...PARTS.map((part) => part.guides),
);
// Equations of modules 2 to 12, one file per module (topics without their own data file yet).
const MODULE_EQUATIONS: readonly (readonly Equation[])[] = [
  fieldsInMatterEquations,
  magnetostaticsEquations,
  magnetismInMatterEquations,
  inductionEquations,
  circuitsEquations,
  maxwellEquations,
  emWavesVacuumEquations,
  opticsEquations,
  radiationEquations,
  emRelativityEquations,
  foundationsEquations,
];
export const ELECTROMAGNETISM_EQUATIONS: readonly Equation[] = [
  ...TOPICS.flatMap((topic) => topic.equations),
  ...MODULE_EQUATIONS.flat(),
];
export const ELECTROMAGNETISM_PROBLEMS: readonly Problem[] = TOPICS.flatMap((topic) => topic.problems);
