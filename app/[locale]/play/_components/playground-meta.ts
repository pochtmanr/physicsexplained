import type { ComponentType } from "react";
import type { z } from "zod";
import type { UrlMode } from "./encode-state";
import { orbitalSchema } from "@/components/playgrounds/orbital-mechanics/schema";
import { spacecraftSchema } from "@/components/playgrounds/spacecraft-globe/schema";
import { blackHoleSchema } from "@/components/playgrounds/black-hole/schema";
import { quantumLightLabSchema } from "@/components/playgrounds/quantum-light-lab/schema";
import { matterWaveLabSchema } from "@/components/playgrounds/matter-wave-lab/schema";
import { motionLabSchema } from "@/components/playgrounds/motion-lab/schema";
import { electricFieldLabSchema } from "@/components/playgrounds/electric-field-lab/schema";
import { relativityLabSchema } from "@/components/playgrounds/relativity-lab/schema";
import { gasLabSchema } from "@/components/playgrounds/gas-lab/schema";
import { phaseLabSchema } from "@/components/playgrounds/phase-lab/schema";
import { wormholeSchema } from "@/components/playgrounds/wormhole/schema";

/**
 * The simulations themselves. What the index and the description pages say about
 * them is in lib/content/playgrounds.ts and lib/content/playground-pages/.
 */
export interface PlaygroundMeta<S extends z.ZodTypeAny = z.ZodTypeAny> {
  slug: string;
  /** Translation key for the title (under `play.<slug>.title`) */
  titleKey: string;
  /** Translation key for the AI starter prompt (under `play.<slug>.aiPrompt`) */
  aiPromptKey: string;
  /** Scene id used in the simulation registry + scene catalog */
  sceneId: string;
  schema: S;
  urlMode: UrlMode;
  /** The actual playground component, lazily loaded */
  loader: () => Promise<{ default: ComponentType }>;
}

export const PLAYGROUNDS: Record<string, PlaygroundMeta> = {
  "orbital-mechanics": {
    slug: "orbital-mechanics",
    titleKey: "play.orbital-mechanics.title",
    aiPromptKey: "play.orbital-mechanics.aiPrompt",
    sceneId: "OrbitalMechanicsPlayground",
    schema: orbitalSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/orbital-mechanics").then((m) => ({
        default: (m as { OrbitalMechanicsPlayground: ComponentType }).OrbitalMechanicsPlayground,
      })),
  },
  spacecraft: {
    slug: "spacecraft",
    titleKey: "play.spacecraft.title",
    aiPromptKey: "play.spacecraft.aiPrompt",
    sceneId: "SpacecraftGlobePlayground",
    schema: spacecraftSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/spacecraft-globe").then((m) => ({
        default: m.SpacecraftGlobePlayground,
      })),
  },
  "black-hole": {
    slug: "black-hole",
    titleKey: "play.black-hole.title",
    aiPromptKey: "play.black-hole.aiPrompt",
    sceneId: "BlackHolePlayground",
    schema: blackHoleSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/black-hole").then((m) => ({
        default: m.BlackHolePlayground,
      })),
  },
  "quantum-light-lab": {
    slug: "quantum-light-lab",
    titleKey: "play.quantum-light-lab.title",
    aiPromptKey: "play.quantum-light-lab.aiPrompt",
    sceneId: "QuantumLightLabPlayground",
    schema: quantumLightLabSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/quantum-light-lab").then((m) => ({
        default: m.QuantumLightLabPlayground,
      })),
  },
  "matter-wave-lab": {
    slug: "matter-wave-lab",
    titleKey: "play.matter-wave-lab.title",
    aiPromptKey: "play.matter-wave-lab.aiPrompt",
    sceneId: "MatterWaveLabPlayground",
    schema: matterWaveLabSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/matter-wave-lab").then((m) => ({
        default: m.MatterWaveLabPlayground,
      })),
  },
  "motion-lab": {
    slug: "motion-lab",
    titleKey: "play.motion-lab.title",
    aiPromptKey: "play.motion-lab.aiPrompt",
    sceneId: "MotionLabPlayground",
    schema: motionLabSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/motion-lab").then((m) => ({
        default: m.MotionLabPlayground,
      })),
  },
  "electric-field-lab": {
    slug: "electric-field-lab",
    titleKey: "play.electric-field-lab.title",
    aiPromptKey: "play.electric-field-lab.aiPrompt",
    sceneId: "ElectricFieldLabPlayground",
    schema: electricFieldLabSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/electric-field-lab").then((m) => ({
        default: m.ElectricFieldLabPlayground,
      })),
  },
  "relativity-lab": {
    slug: "relativity-lab",
    titleKey: "play.relativity-lab.title",
    aiPromptKey: "play.relativity-lab.aiPrompt",
    sceneId: "RelativityLabPlayground",
    schema: relativityLabSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/relativity-lab").then((m) => ({
        default: m.RelativityLabPlayground,
      })),
  },
  "gas-lab": {
    slug: "gas-lab",
    titleKey: "play.gas-lab.title",
    aiPromptKey: "play.gas-lab.aiPrompt",
    sceneId: "GasLabPlayground",
    schema: gasLabSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/gas-lab").then((m) => ({
        default: m.GasLabPlayground,
      })),
  },
  "phase-lab": {
    slug: "phase-lab",
    titleKey: "play.phase-lab.title",
    aiPromptKey: "play.phase-lab.aiPrompt",
    sceneId: "PhaseLabPlayground",
    schema: phaseLabSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/phase-lab").then((m) => ({
        default: m.PhaseLabPlayground,
      })),
  },
  wormhole: {
    slug: "wormhole",
    titleKey: "play.wormhole.title",
    aiPromptKey: "play.wormhole.aiPrompt",
    sceneId: "WormholePlayground",
    schema: wormholeSchema,
    urlMode: "blob",
    loader: () =>
      import("@/components/playgrounds/wormhole").then((m) => ({
        default: m.WormholePlayground,
      })),
  },
};

export function getPlayground(slug: string): PlaygroundMeta | undefined {
  return PLAYGROUNDS[slug];
}

export const PLAYGROUND_SLUGS = Object.keys(PLAYGROUNDS);
