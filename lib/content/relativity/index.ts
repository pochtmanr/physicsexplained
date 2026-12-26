// Relativity content modules, one file per topic so parallel work on
// different topics never touches the same file. The shared registries
// (figure-guides.ts, equations.ts, problems.ts) spread these in.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import * as galileanRelativity from "./galilean-relativity";
import * as maxwellAndLight from "./maxwell-and-the-speed-of-light";
import * as michelsonMorley from "./michelson-morley";
import * as twoPostulates from "./einsteins-two-postulates";
import * as relativeSimultaneity from "./relative-simultaneity";
import * as dictionaryFoundations1 from "./dictionary-foundations-1";
import * as dictionaryFoundations2 from "./dictionary-foundations-2";
import * as dictionaryFoundations3 from "./dictionary-foundations-3";
import * as srKinematics from "./equations-sr-kinematics";
import * as spacetimeGeometry from "./equations-spacetime-geometry";
import * as relativisticDynamics from "./equations-relativistic-dynamics";
import * as srApplications from "./equations-sr-applications";
import * as equivalencePrinciple from "./equations-equivalence-principle";
import * as tensorCalculus from "./equations-tensor-calculus";
import * as curvatureAndEfe from "./equations-curvature-and-efe";
import * as schwarzschildAndTests from "./equations-schwarzschild-and-tests";
import * as blackHoles from "./equations-black-holes";
import * as gravitationalWaves from "./equations-gravitational-waves";
import * as cosmology from "./equations-cosmology";
import * as frontiers from "./equations-frontiers";

export { galileanRelativity, maxwellAndLight, michelsonMorley, twoPostulates, relativeSimultaneity };

const TOPICS = [galileanRelativity, maxwellAndLight, michelsonMorley, twoPostulates, relativeSimultaneity];
const PARTS = [...TOPICS, dictionaryFoundations1, dictionaryFoundations2, dictionaryFoundations3];

export const RELATIVITY_GUIDES: Readonly<Record<string, FigureGuide>> = Object.assign(
  {},
  ...PARTS.map((part) => part.guides),
);
/** Equation index entries of the later modules, one file per module, in reading order. */
const EQUATION_MODULES = [
  srKinematics,
  spacetimeGeometry,
  relativisticDynamics,
  srApplications,
  equivalencePrinciple,
  tensorCalculus,
  curvatureAndEfe,
  schwarzschildAndTests,
  blackHoles,
  gravitationalWaves,
  cosmology,
  frontiers,
];
export const RELATIVITY_EQUATIONS: readonly Equation[] = [
  ...TOPICS.flatMap((topic) => topic.equations),
  ...EQUATION_MODULES.flatMap((part) => part.equations),
];
export const RELATIVITY_PROBLEMS: readonly Problem[] = TOPICS.flatMap((topic) => topic.problems);
