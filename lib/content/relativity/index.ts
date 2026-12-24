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

export { galileanRelativity, maxwellAndLight, michelsonMorley, twoPostulates, relativeSimultaneity };

const TOPICS = [galileanRelativity, maxwellAndLight, michelsonMorley, twoPostulates, relativeSimultaneity];
const PARTS = [...TOPICS, dictionaryFoundations1, dictionaryFoundations2, dictionaryFoundations3];

export const RELATIVITY_GUIDES: Readonly<Record<string, FigureGuide>> = Object.assign(
  {},
  ...PARTS.map((part) => part.guides),
);
export const RELATIVITY_EQUATIONS: readonly Equation[] = TOPICS.flatMap((topic) => topic.equations);
export const RELATIVITY_PROBLEMS: readonly Problem[] = TOPICS.flatMap((topic) => topic.problems);
