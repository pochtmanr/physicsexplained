// Turns a seed file (content/seeds/*.json) into `content_entries` rows. Used by
// scripts/content/publish-seeds.ts and by the local preview (mdx-preview.ts).
import { createHash } from "node:crypto";
import type { Block } from "./blocks";

interface TopicRefSeed { branchSlug: string; topicSlug: string }

interface GlossarySeed {
  slug: string;
  title: string;
  subtitle: string;
  definition: string[];
  history?: string;
  category: "instrument" | "concept" | "unit" | "phenomenon";
  relatedPhysicists?: string[];
  relatedTopics?: TopicRefSeed[];
  visualization?: string;
}

interface PhysicistSeed {
  slug: string;
  name: string;
  subtitle?: string;
  born: string;
  died: string;
  nationality: string;
  bio: string[];
  contributions?: string[];
  /** One line with its year in brackets, or the full object. */
  majorWorks?: (string | { title: string; year: string; description: string })[];
  relatedTopics?: TopicRefSeed[];
}

// `locale` defaults to "en". A Hebrew file (e.g. quantum-module-1.he.json)
// sets "locale": "he" and repeats each slug with hand-written Hebrew text.
export interface SeedFile { locale?: string; glossary?: GlossarySeed[]; physicists?: PhysicistSeed[] }

function paragraphs(texts: string[]): Block[] {
  return texts.map((t) => ({ type: "paragraph", inlines: [t] }));
}

function sha256(buf: string): string {
  return createHash("sha256").update(buf).digest("hex");
}

export interface SeedRow {
  kind: "glossary" | "physicist";
  slug: string;
  locale: string;
  title: string;
  subtitle: string | null;
  blocks: Block[];
  aside_blocks: Block[];
  meta: Record<string, unknown>;
  source_hash: string;
}

function glossaryRow(seed: GlossarySeed, locale: string): SeedRow {
  const meta: Record<string, unknown> = { category: seed.category };
  if (seed.relatedPhysicists?.length) meta.relatedPhysicists = seed.relatedPhysicists;
  if (seed.relatedTopics?.length) meta.relatedTopics = seed.relatedTopics;
  if (seed.history) meta.history = seed.history;
  if (seed.visualization) meta.visualization = seed.visualization;
  return {
    kind: "glossary",
    slug: seed.slug,
    locale,
    title: seed.title,
    subtitle: seed.subtitle || null,
    blocks: paragraphs(seed.definition),
    aside_blocks: [],
    meta,
    source_hash: sha256(JSON.stringify(seed)),
  };
}

function physicistRow(seed: PhysicistSeed, locale: string): SeedRow {
  const meta: Record<string, unknown> = {
    born: seed.born,
    died: seed.died,
    nationality: seed.nationality,
  };
  if (seed.contributions?.length) meta.contributions = seed.contributions;
  if (seed.majorWorks?.length) meta.majorWorks = seed.majorWorks;
  if (seed.relatedTopics?.length) meta.relatedTopics = seed.relatedTopics;
  return {
    kind: "physicist",
    slug: seed.slug,
    locale,
    title: seed.name,
    subtitle: seed.subtitle || null,
    blocks: paragraphs(seed.bio),
    aside_blocks: [],
    meta,
    source_hash: sha256(JSON.stringify(seed)),
  };
}

/** Every row a seed file declares, in its language. */
export function seedRows(file: SeedFile): SeedRow[] {
  const locale = file.locale ?? "en";
  return [
    ...(file.glossary ?? []).map((g) => glossaryRow(g, locale)),
    ...(file.physicists ?? []).map((p) => physicistRow(p, locale)),
  ];
}
