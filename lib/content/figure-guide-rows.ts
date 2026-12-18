/**
 * Rows for the `figure_guides` and `figure_guide_strings` tables
 * (supabase/migrations/0027_figure_guides.sql), built from the guide registry
 * and the wording in `messages/<locale>/scenes.json`.
 *
 * Pure: no database, no file system. `scripts/content/publish-guides.ts` does
 * the reading and writing. The shapes here are the contract the iOS app
 * decodes (docs/ios/02-api-contracts.md §2.8); change them with care.
 */
import type { FigureGuide, FigureGuideItem } from "./figure-guides";

export interface PublishedGuideItem {
  key: string;
  /** Brand colour token ("cyan", "amber", …), or null when the item has none. */
  color: string | null;
}

export interface PublishedGuideStructure {
  prose: { before: number; after: number };
  readouts: PublishedGuideItem[];
  controls: PublishedGuideItem[];
  formulas: { key: string; tex: string }[];
  terms: string[];
  physicists: string[];
  equations: string[];
  problems: string[];
}

export interface PublishedGuideStrings {
  /** Readouts and controls, by key. */
  items: Record<string, { label: string; text: string }>;
  /** Formula captions, by key. */
  formulas: Record<string, string>;
  /** "Try this" steps, in order. */
  try: string[];
  /** What the figure leaves out; null when the scene has no such note. */
  limits: string | null;
}

const COLOR_VAR = /^var\(--color-([a-z0-9-]+)\)$/;

/** "var(--color-cyan)" → "cyan". Anything else is a registry mistake. */
export function colorToken(css: string | undefined): string | null {
  if (css === undefined) return null;
  const m = COLOR_VAR.exec(css);
  if (!m) throw new Error(`guide colour is not a brand token: ${css}`);
  return m[1];
}

function item(i: FigureGuideItem): PublishedGuideItem {
  return { key: i.key, color: colorToken(i.color) };
}

export function guideStructure(guide: FigureGuide): PublishedGuideStructure {
  return {
    prose: { before: guide.prose.before, after: guide.prose.after },
    readouts: guide.readouts.map(item),
    controls: guide.controls.map(item),
    formulas: guide.formulas.map((f) => ({ key: f.key, tex: f.tex })),
    terms: [...guide.terms],
    physicists: [...guide.physicists],
    equations: [...guide.equations],
    problems: [...guide.problems],
  };
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function text(v: unknown, where: string): string {
  if (typeof v !== "string" || v.trim() === "") throw new Error(`missing guide string: ${where}`);
  return v;
}

/**
 * The wording of one guide in one locale, holding exactly the keys the
 * structure names. Returns null when the locale has no guide for the scene at
 * all (not yet translated); throws when it has one that is incomplete.
 */
export function guideStrings(
  guide: FigureGuide,
  scenes: Record<string, unknown>,
): PublishedGuideStrings | null {
  const ns = scenes[guide.namespace];
  const raw = isRecord(ns) ? ns.guide : undefined;
  if (!isRecord(raw)) return null;

  const at = (k: string) => `${guide.namespace}.guide.${k}`;
  const rawItems = isRecord(raw.items) ? raw.items : {};
  const rawFormulas = isRecord(raw.formulas) ? raw.formulas : {};
  const rawTry = isRecord(raw.try) ? raw.try : {};

  const items: PublishedGuideStrings["items"] = {};
  for (const { key } of [...guide.readouts, ...guide.controls]) {
    const entry = rawItems[key];
    if (!isRecord(entry)) throw new Error(`missing guide string: ${at(`items.${key}`)}`);
    items[key] = {
      label: text(entry.label, at(`items.${key}.label`)),
      text: text(entry.text, at(`items.${key}.text`)),
    };
  }

  const formulas: PublishedGuideStrings["formulas"] = {};
  for (const { key } of guide.formulas) {
    formulas[key] = text(rawFormulas[key], at(`formulas.${key}`));
  }

  const steps: string[] = [];
  for (let n = 1; n <= guide.trySteps; n++) {
    steps.push(text(rawTry[String(n)], at(`try.${n}`)));
  }

  return {
    items,
    formulas,
    try: steps,
    limits: typeof raw.limits === "string" && raw.limits.trim() !== "" ? raw.limits : null,
  };
}
