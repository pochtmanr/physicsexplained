import type { PlaygroundPage } from "./types";
import { blackHole } from "./black-hole";
import { electricFieldLab } from "./electric-field-lab";
import { gasLab } from "./gas-lab";
import { matterWaveLab } from "./matter-wave-lab";
import { motionLab } from "./motion-lab";
import { orbitalMechanics } from "./orbital-mechanics";
import { phaseLab } from "./phase-lab";
import { quantumLightLab } from "./quantum-light-lab";
import { relativityLab } from "./relativity-lab";
import { spacecraft } from "./spacecraft";
import { wormhole } from "./wormhole";

export type { PlaygroundPage, PlaygroundTry, Text } from "./types";

export const PLAYGROUND_PAGES: Readonly<Record<string, PlaygroundPage>> = {
  spacecraft,
  "black-hole": blackHole,
  "orbital-mechanics": orbitalMechanics,
  "quantum-light-lab": quantumLightLab,
  "matter-wave-lab": matterWaveLab,
  "motion-lab": motionLab,
  "electric-field-lab": electricFieldLab,
  "relativity-lab": relativityLab,
  "gas-lab": gasLab,
  "phase-lab": phaseLab,
  wormhole,
};

export function textIn(text: { en: string; he: string }, locale: string): string {
  return locale === "he" ? text.he : text.en;
}
