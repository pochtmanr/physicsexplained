// Classical mechanics content modules, one file per topic so parallel work on
// different topics never touches the same file. The shared registries
// (figure-guides.ts, equations.ts, problems.ts) spread these in.
import type { FigureGuide } from "../figure-guides";
import type { Equation } from "../types";
import * as straightLine from "./motion-in-a-straight-line";
import * as projectiles from "./vectors-and-projectile-motion";
import * as newtonsLaws from "./newtons-three-laws";
import * as circularMotion from "./circular-motion";
import * as frictionAndDrag from "./friction-and-drag";
import * as rotatingFrames from "./non-inertial-frames";
import * as energyAndWork from "./energy-and-work";
import * as momentumAndCollisions from "./momentum-and-collisions";
import * as angularMomentum from "./angular-momentum";
import * as torque from "./torque-and-rotational-dynamics";
import * as momentOfInertia from "./moment-of-inertia";
import * as rollingMotion from "./rolling-motion";
import * as gyroscopes from "./gyroscopes-and-precession";
import * as gravitation from "./universal-gravitation";
import * as kepler from "./kepler";
import * as tides from "./tides-and-three-body";
import * as pendulum from "./the-simple-pendulum";
import * as waves from "./waves";
import * as fluids from "./fluids";
import * as analyticalMechanics from "./analytical-mechanics";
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

/**
 * Equations of the topics after the first module, added to the index in the
 * second pass. These files hold equations only (no figure guides or problems);
 * ../equations.ts spreads this in after its inline mechanics entries.
 */
export const MECHANICS_MORE_EQUATIONS: readonly Equation[] = [
  energyAndWork,
  momentumAndCollisions,
  angularMomentum,
  torque,
  momentOfInertia,
  rollingMotion,
  gyroscopes,
  gravitation,
  kepler,
  tides,
  pendulum,
  waves,
  fluids,
  analyticalMechanics,
].flatMap((part) => part.equations);
