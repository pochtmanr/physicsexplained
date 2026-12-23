// Quantum branch content modules, one file per topic so parallel work on
// different topics never touches the same file. The shared registries
// (figure-guides.ts, equations.ts, problems.ts) spread these in.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import * as blackBody from "./black-body-radiation";
import * as photoelectric from "./the-photoelectric-effect";
import * as momentumOfLight from "./the-momentum-of-light";
import * as bohrAtom from "./the-bohr-atom";
import * as franckHertz from "./the-franck-hertz-experiment";
import * as dictionaryBohr from "./dictionary-bohr";
import * as deBroglie from "./de-broglie-matter-waves";
import * as electronDiffraction from "./electron-diffraction";
import * as doubleSlit from "./the-double-slit-one-at-a-time";
import * as wavePackets from "./wave-packets-and-group-velocity";
import * as dictionaryDuality from "./dictionary-duality";

const TOPICS = [blackBody, photoelectric, momentumOfLight, bohrAtom, franckHertz, dictionaryBohr, deBroglie, electronDiffraction, doubleSlit, wavePackets, dictionaryDuality];

export const QUANTUM_GUIDES: Readonly<Record<string, FigureGuide>> = Object.assign(
  {},
  ...TOPICS.map((t) => t.guides),
);
export const QUANTUM_EQUATIONS: readonly Equation[] = TOPICS.flatMap((t) => t.equations);
export const QUANTUM_PROBLEMS: readonly Problem[] = TOPICS.flatMap((t) => t.problems);
