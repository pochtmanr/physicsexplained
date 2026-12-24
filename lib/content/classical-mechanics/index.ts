// Classical mechanics content modules, one file per topic so parallel work on
// different topics never touches the same file. The shared registries
// (figure-guides.ts, equations.ts, problems.ts) spread these in.
import type { FigureGuide } from "../figure-guides";
import * as straightLine from "./motion-in-a-straight-line";
import * as projectiles from "./vectors-and-projectile-motion";
import * as newtonsLaws from "./newtons-three-laws";
import * as circularMotion from "./circular-motion";
import * as frictionAndDrag from "./friction-and-drag";
import * as rotatingFrames from "./non-inertial-frames";
import * as dictionaryMotion1 from "./dictionary-motion-1";
import * as dictionaryMotion2 from "./dictionary-motion-2";
import * as dictionaryMotion3 from "./dictionary-motion-3";
import * as dictionaryMotion4 from "./dictionary-motion-4";
import * as dictionaryMotion5 from "./dictionary-motion-5";

export { straightLine, projectiles, newtonsLaws, circularMotion, frictionAndDrag, rotatingFrames };

const PARTS = [straightLine, projectiles, newtonsLaws, circularMotion, frictionAndDrag, rotatingFrames, dictionaryMotion1, dictionaryMotion2, dictionaryMotion3, dictionaryMotion4, dictionaryMotion5];

export const MECHANICS_GUIDES: Readonly<Record<string, FigureGuide>> = Object.assign(
  {},
  ...PARTS.map((part) => part.guides),
);
