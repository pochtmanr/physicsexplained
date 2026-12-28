// Articles refer to each other and to their own parts by number: "§02.2",
// "FIG.24", "FIG.03a", "EQ.02". On the page those numbers are printed beside
// the things they name; in an assistant's answer they name nothing. This
// turns each into words: a module's or topic's title, a figure's title, an
// ordinary equation number. Pure: registries only.

import type { Locale } from "@/i18n/config";
import type { Block, Inline } from "@/lib/content/blocks";
import { getBranch } from "@/lib/content/branches";
import { toTitleCase } from "@/lib/seo/title";
import { captionParts, plainWords } from "./display";
import { isPublished } from "@/lib/seo/published";
import { localTitle } from "./titles";
import { TOPIC_FORMULAS } from "./topic-formulas.generated";

export interface ReferenceContext {
  /** "branch/topic" of the article the text is from; null for any other page. */
  topic: string | null;
  locale: Locale;
  /** Titles of the figures of this page, by tag ("FIG.03a", "FIG.1"). */
  figures?: ReadonlyMap<string, string>;
  /** Equations printed with a number in this text ("EQ.02"); others are written out. */
  numbered?: ReadonlySet<string>;
  /** Titles of this article's own sections, by number. */
  sections?: ReadonlyMap<number, string>;
}

const WORDS = {
  en: { quote: (s: string) => `“${s}”`, figure: "the figure", equation: "equation", theEquation: "the equation", section: "an earlier section" },
  he: { quote: (s: string) => `„${s}”`, figure: "האיור", equation: "משוואה", theEquation: "המשוואה", section: "סעיף קודם" },
} as const satisfies Record<Locale, unknown>;

function topicTitle(branch: string, slug: string, title: string, locale: Locale): string {
  return localTitle(`${branch}/${slug}`, toTitleCase(title), locale);
}

/**
 * The mechanics articles were numbered several times and keep numbers from
 * each: "FIG.08" is energy in one and Noether's theorem in another. What each
 * number means was read from its sentence; one not listed here names nothing.
 */
const MECHANICS_REFERENCES: Readonly<Record<string, Readonly<Record<number, string>>>> = {
  "bernoullis-principle": { 8: "energy-and-work", 24: "pressure-and-buoyancy", 26: "viscosity-and-reynolds-number" },
  "beyond-small-angles": { 1: "the-simple-pendulum", 3: "damped-and-driven-oscillations" },
  "gyroscopes-and-precession": { 12: "the-wobbling-earth" },
  "moment-of-inertia": { 11: "gyroscopes-and-precession", 12: "the-wobbling-earth" },
  "noethers-theorem": { 8: "noethers-theorem" },
  "phase-space": { 7: "the-simple-pendulum", 14: "beyond-small-angles" },
  "the-hamiltonian": { 1: "the-simple-pendulum", 4: "energy-and-work", 8: "noethers-theorem", 30: "the-hamiltonian" },
  "the-lagrangian": {
    1: "the-simple-pendulum",
    4: "beyond-small-angles",
    12: "energy-and-work",
    28: "the-principle-of-least-action",
    31: "phase-space",
  },
  "the-principle-of-least-action": {
    4: "vectors-and-projectile-motion",
    8: "noethers-theorem",
    29: "the-lagrangian",
    30: "the-hamiltonian",
  },
  "the-wave-equation": { 17: "standing-waves-and-modes" },
  "the-wobbling-earth": { 11: "gyroscopes-and-precession" },
  "torque-and-rotational-dynamics": { 10: "moment-of-inertia" },
  "viscosity-and-reynolds-number": { 4: "friction-and-drag" },
};

/** The branches as the last mechanics article numbers them, an order the site no longer uses. */
const PHASE_SPACE_BRANCHES: Readonly<Record<number, string>> = {
  2: "Electromagnetism",
  3: "Thermodynamics",
  4: "Relativity",
  5: "Quantum Mechanics",
  6: "Modern Physics",
};

/** The topic an article number names within a branch: "FIG.24" → Energy in Magnetic Fields. */
function topicByFigure(topic: string | null, number: number, locale: Locale): string | null {
  const branch = getBranch(topic?.split("/")[0] ?? "");
  const slug = branch?.slug === "classical-mechanics" ? (MECHANICS_REFERENCES[topic?.split("/")[1] ?? ""]?.[number] ?? "") : null;
  const found = branch?.topics.find((t) => slug !== null ? t.slug === slug : Number(/^FIG\.(\d+)/.exec(t.eyebrow)?.[1]) === number);
  return branch && found ? topicTitle(branch.slug, found.slug, found.title, locale) : null;
}

/** What "§02" or "§02.2" names within a branch: a module or one of its topics. */
function bySection(topic: string | null, module: number, index: number | null, locale: Locale): string | null {
  const branch = getBranch(topic?.split("/")[0] ?? "");
  // The last mechanics article points on to the other branches by number.
  if (topic === "classical-mechanics/phase-space") {
    return PHASE_SPACE_BRANCHES[module] ?? null;
  }
  const mod = branch?.modules.find((m) => m.index === module);
  if (!branch || !mod) return null;
  if (index === null) return mod.title;
  const found = branch.topics.filter((t) => t.module === mod.slug)[index - 1];
  return found ? topicTitle(branch.slug, found.slug, found.title, locale) : null;
}

const equationId = (raw: string) => `EQ.${raw.toLowerCase()}`;

/** The TeX of a numbered equation of an article; its last word when only a number is known. */
function equationTex(topic: string | null, id: string): string | null {
  const found = TOPIC_FORMULAS.find((f) => f.topic === topic && f.id.toLowerCase() === id.toLowerCase());
  return found && found.tex.length <= 90 && !/\\begin|\n/.test(found.tex) ? found.tex.replace(/[.,;]\s*$/, "") : null;
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Text with its numbered references put into words. */
export function resolveReferences(text: string, context: ReferenceContext): string {
  if (!/FIG|EQ|§|איור/u.test(text)) return plainWords(text);
  const { topic, locale, figures, numbered } = context;
  const w = WORDS[locale] ?? WORDS.en;
  /** At the start of a sentence an English phrase takes a capital. */
  const place = (phrase: string, offset: number, whole: string) =>
    /(?:^|[.!?:]\s+|\n\s*)$/.test(whole.slice(0, offset)) ? capital(phrase) : phrase;

  const out = text
    // A range of figures in brackets only repeats what the sentence says.
    .replace(/\s*\((?:איורים|FIGS\.)\s?\d{1,2}\s?[–-]\s?\d{1,2}\)/gu, "")
    // Isolates set around a Latin number would now hold Hebrew words; a word before the number is taken with it.
    .replace(/(?:משוואה\s+)?\u2066((?:EQ|FIG)S?\.\s?\d{1,2}[a-z]?)\u2069/gu, "$1")
    // "FIG.19, §02": a section of another article.
    .replace(/\b(FIG\.\s?\d{1,2}),\s*§\s?\d+(?:\.\d+)?/g, "$1")
    // Hebrew joins its prepositions to the word: "באיור 02".
    .replace(/(?<![\p{L}\d])([ובלמשכה]{0,2})איור\s?(\d{1,2})([א-ת](?![א-ת]))?(?!\d)/gu, (_match, prefix: string, n: string, letter: string | undefined) => {
      const own = figures?.get(`${Number(n)}${letter ?? ""}`);
      const other = own || letter ? null : topicByFigure(topic, Number(n), locale);
      if (own) return `${prefix}איור ${w.quote(own)}`;
      if (other) return `${prefix.replace("ה", "")}מאמר ${w.quote(other)}`;
      return `${prefix || "ה"}איור`;
    })
    .replace(/(?<![\p{L}\d])FIGS?(?:URE)?\.?\s?(\d{1,2})([a-z])?(?![\p{L}\d])/giu, (match, n: string, letter: string | undefined, offset: number, whole: string) => {
      // "figure 3" in running prose about something else is left alone.
      if (/^fig(ure)?s? /i.test(match) && !/^FIG/.test(match)) return match;
      const own =
        figures?.get(`${Number(n)}${letter ?? ""}`.toLowerCase());
      if (own) return place(`${w.figure} ${w.quote(own)}`, offset, whole);
      const other = letter ? null : topicByFigure(topic, Number(n), locale);
      return other ? w.quote(other) : place(w.figure, offset, whole);
    })
    // "§01–§07" and "§02.1–4": a range is named by its ends.
    .replace(/(?:[Ss]ection\s+)?§§?\s?(\d{1,2})(?:\.(\d{1,2}))?(?![\d])/g, (match, module: string, index: string | undefined, offset: number, whole: string) => {
      // One digit is a section of the same article ("§3"), and so is every number in most mechanics articles.
      const local = module.length === 1 || (topic?.startsWith("classical-mechanics/") && topic !== "classical-mechanics/phase-space");
      const named = local ? (context.sections?.get(Number(module)) ?? null) : bySection(topic, Number(module), index ? Number(index) : null, locale);
      return named ? w.quote(named) : place(w.section, offset, whole);
    })
    .replace(/(?:\b[Ee]quations?\s+)?(?<![\p{L}\d])EQS?\.\s?(\d{1,2}[a-z]?)(?:\.\d+)?(?![\p{L}\d])/gu, (_match, n: string, offset: number, whole: string) => {
      const id = equationId(n);
      if (numbered?.has(id)) return place(`${w.equation} (${n.replace(/^0+/, "")})`, offset, whole);
      const tex = equationTex(topic, id);
      return place(tex ? `${w.theEquation} $${tex}$` : w.theEquation, offset, whole);
    })
    // “Electromagnetism” Electromagnetism
    .replace(/“([^”]+)” \1\b/g, "“$1”")
    // “Energy in Magnetic Fields” (Energy in Magnetic Fields)
    .replace(/“([^”]+)”\s*\(\s*([^()]+?)\s*\)/g, (match, a: string, b: string) => (a.toLowerCase() === b.toLowerCase() ? `“${a}”` : match))
    .replace(/\b(the|The) the (figure|equation)\b/g, "$1 $2");
  return plainWords(out);
}

/** A trailing reference that the link after it repeats: "the §02.2 [length contraction]". */
const BEFORE_LINK = /(?:\b(?:RT|SR|EM|CM)\s+)?§\s?\d{1,2}(?:\.\d{1,2})?\s*$/;

/** A link to a dictionary or biography page, or only its words where there is no such page. */
function pageLink(link: Extract<Inline, { kind: "term" | "physicist" }>): Inline {
  if (isPublished(link.kind === "term" ? "glossary" : "physicist", link.slug)) return link;
  const words = link.slug.replace(/-/g, " ");
  return link.text?.trim() || (link.kind === "term" ? words : words.replace(/(^|\s)\p{Ll}/gu, (c) => c.toUpperCase()));
}

function inlines(list: readonly Inline[], context: ReferenceContext): Inline[] {
  return list.map((inline, i): Inline => {
    if (typeof inline === "string") {
      const next = list[i + 1];
      const linked = typeof next === "object" && ["link", "term", "physicist"].includes(next.kind);
      return resolveReferences(linked ? inline.replace(BEFORE_LINK, "") : inline, context);
    }
    // A link the article's author set as code by mistake.
    if (inline.kind === "code") {
      const tag = /^<(Term|PhysicistLink)\s+slug=["']([^"']+)["']\s*\/?>(?:([^<]*)<\/\1>)?$/.exec(inline.text.trim());
      if (tag) return pageLink({ kind: tag[1] === "Term" ? "term" : "physicist", slug: tag[2], text: tag[3] ?? "" });
    }
    // "`§07`": a reference set as code is still a reference.
    if (inline.kind === "code" && /^§\s?\d/.test(inline.text)) return resolveReferences(inline.text, context);
    if (inline.kind === "em" || inline.kind === "strong") return { ...inline, inlines: inlines(inline.inlines, context) };
    if (inline.kind === "term" || inline.kind === "physicist") {
      return pageLink({ ...inline, text: inline.text ? resolveReferences(inline.text, context) : inline.text });
    }
    if (inline.kind === "link" && inline.text) return { ...inline, text: resolveReferences(inline.text, context) };
    return inline;
  });
}

const squash = (tex: string) => tex.replace(/\s+/g, "");

/** The figures of an article by tag, with the titles the connector gives them. */
function figureTitles(blocks: readonly Block[], out = new Map<string, string>()): Map<string, string> {
  for (const block of blocks) {
    if (block.type === "section" || block.type === "callout") figureTitles(block.children, out);
    if (block.type !== "figure" || !block.caption) continue;
    const tag = /^\s*(?:FIG\.|איור)\s?0*(\d+(?:\.\d+)?)([a-zא-ת](?![\p{L}]))?/iu.exec(block.caption);
    if (tag) {
      const id = block.content.kind === "simulation" ? block.content.component : null;
      out.set(`${tag[1]}${tag[2] ?? ""}`.toLowerCase(), captionParts(block.caption, id).title);
    }
  }
  return out;
}

/**
 * An article's blocks as they read away from the page. Numbered references
 * become words, set-apart formulas carry an ordinary number (`\tag{2}`) for
 * the references to them, captions lose their figure numbers and editor's
 * notes. What the article says is not changed.
 */
export function standaloneBlocks(blocks: readonly Block[], topic: string | null, locale: Locale): Block[] {
  const own = TOPIC_FORMULAS.filter((f) => f.topic === topic);
  const idByTex = new Map(own.map((f) => [squash(f.tex), f.id]));
  // Only the equations the text refers to need a number.
  const cited = new Set([...JSON.stringify(blocks).matchAll(/EQ\.\s?(\d{1,2}[a-z]?)/g)].map((m) => equationId(m[1])));
  const numbered = new Set<string>();

  const idOf = (block: Block): string | null => {
    if (block.type === "equation" && block.tex.trim()) return block.id ?? idByTex.get(squash(block.tex)) ?? null;
    if (block.type === "paragraph" && block.inlines.length === 1) {
      const [only] = block.inlines;
      if (typeof only === "object" && only.kind === "formula") return idByTex.get(squash(only.tex)) ?? null;
    }
    return null;
  };
  const scan = (list: readonly Block[]) => {
    for (const block of list) {
      const id = idOf(block);
      const tex = id && block.type === "equation" ? block.tex : "";
      if (id && cited.has(id) && !/\\tag|\\begin\{align/.test(tex)) numbered.add(id);
      if (block.type === "section" || block.type === "callout") scan(block.children);
    }
  };
  scan(blocks);
  const sections = new Map(blocks.flatMap((b) => (b.type === "section" ? [[b.index, plainWords(b.title)] as const] : [])));
  const context: ReferenceContext = { topic, locale, figures: figureTitles(blocks), numbered, sections };
  const text = (value: string) => resolveReferences(value, context);
  const tagged = (tex: string, id: string | null) =>
    id && numbered.has(id) ? `${tex.trim()} \\tag{${id.replace(/^EQ\.0*/, "")}}` : tex;

  const convert = (list: readonly Block[]): Block[] =>
    list.map((block): Block => {
      switch (block.type) {
        case "section":
          return { ...block, title: text(block.title), children: convert(block.children) };
        case "callout":
          return { ...block, children: convert(block.children) };
        case "heading":
          return { ...block, text: text(block.text) };
        case "paragraph": {
          const [only] = block.inlines;
          // A formula alone in its paragraph is a set-apart equation that lost its number.
          if (block.inlines.length === 1 && typeof only === "object" && only.kind === "formula") {
            return { type: "equation", tex: tagged(only.tex, idOf(block)) };
          }
          return { ...block, inlines: inlines(block.inlines, context) };
        }
        case "equation":
          return { ...block, tex: tagged(block.tex, idOf(block)), prose: block.prose ? text(block.prose) : block.prose };
        case "list":
          return { ...block, items: block.items.map((item) => inlines(item, context)) };
        case "quote":
          return { ...block, inlines: inlines(block.inlines, context) };
        case "table":
          return {
            ...block,
            header: block.header?.map((cell) => inlines(cell, context)),
            rows: block.rows.map((row) => row.map((cell) => inlines(cell, context))),
          };
        case "figure": {
          if (!block.caption) return block;
          const id = block.content.kind === "simulation" ? block.content.component : null;
          const { title, text: rest } = captionParts(block.caption, id);
          return { ...block, caption: text(rest ? `${title}. ${rest}` : title) };
        }
      }
    });
  return convert(blocks);
}
