// Collects the numbered equations of every topic article (EQ.01, EQ.02, …)
// from the MDX in the working tree and writes them to
// lib/mcp/topic-formulas.generated.ts, so the connector can find and show
// them without a database round-trip. Run `pnpm mcp:build-formulas` after
// changing an article's equations; the generated file is committed and
// tests/mcp/formulas.test.ts fails when it is stale.
//
// Each equation carries the section it is in and the sentence that leads to
// it, in English and, where the article has content.he.mdx, in Hebrew.

import { existsSync, readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import fg from "fast-glob";
import type { Block, Inline } from "@/lib/content/blocks";
import { inlineText } from "@/lib/present/slides";
import { parseMdx } from "../content/parse-mdx";

const root = process.cwd();
export const GENERATED_PATH = path.join(root, "lib/mcp/topic-formulas.generated.ts");

const LEAD_MAX = 220;

interface Found {
  id: string;
  tex: string;
  section: string;
  lead: string;
}

/** The end of a paragraph, from the start of a sentence, short enough for one line of a card. */
function leadOf(paragraph: string): string {
  const text = paragraph.replace(/\s+/g, " ").trim();
  if (text.length <= LEAD_MAX) return text;
  const sentences = text.split(/(?<=[.!?:])\s+(?=\S)/);
  let lead = "";
  for (let i = sentences.length - 1; i >= 0; i--) {
    const next = lead ? `${sentences[i]} ${lead}` : sentences[i];
    if (next.length > LEAD_MAX) break;
    lead = next;
  }
  return lead;
}

/** Plain words as TeX text, for an equation an article wrote without TeX. */
function asText(prose: string): string {
  const escaped = prose
    // A string attribute of the MDX may hold escapes: "\\u2202H".
    .replace(/\\u([0-9a-fA-F]{4})/g, (_match, code: string) => String.fromCharCode(parseInt(code, 16)))
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\\/g, "\\textbackslash ")
    .replace(/([{}$%&#_])/g, "\\$1")
    .replace(/\^/g, "\\textasciicircum ")
    .replace(/~/g, "\\textasciitilde ");
  return `\\text{${escaped}}`;
}

/** A paragraph as Markdown text: its formulas in dollar signs. */
function paragraphText(inlines: readonly Inline[]): string {
  return inlines
    .map((inline) => {
      if (typeof inline === "string") return inline;
      if (inline.kind === "formula") return `$${inline.tex}$`;
      if (inline.kind === "em" || inline.kind === "strong") return paragraphText(inline.inlines);
      return inlineText([inline]);
    })
    .join("");
}

function collect(blocks: Block[], section: string, out: Found[]): void {
  let before = "";
  for (const block of blocks) {
    if (block.type === "section") {
      collect(block.children, block.title, out);
    } else if (block.type === "callout") {
      collect(block.children, section, out);
    } else if (block.type === "paragraph") {
      const only = block.inlines.length === 1 ? block.inlines[0] : null;
      // `<EquationBlock id="EQ.01">$$…$$</EquationBlock>` on one line parses
      // as a paragraph holding one formula, without its number.
      if (only && typeof only !== "string" && only.kind === "formula") {
        out.push({ id: "", tex: only.tex.trim(), section, lead: leadOf(before) });
      } else {
        before = paragraphText(block.inlines);
      }
    } else if (block.type === "equation") {
      // Older articles write an equation as plain text; it is set as text.
      const tex = block.tex.trim() || (block.prose ? asText(block.prose) : "");
      if (tex) out.push({ id: block.id ?? "", tex, section, lead: leadOf(before) });
    } else {
      before = "";
    }
  }
}

/**
 * The numbered equations of one file. Where every set-apart formula of the
 * file is an EquationBlock, the numbers the parser lost are read from the
 * source in order; otherwise only the equations that kept theirs are taken.
 */
function read(file: string): Found[] {
  const source = readFileSync(file, "utf8");
  const all: Found[] = [];
  collect(parseMdx(source).blocks, "", all);
  const ids = [...source.matchAll(/<EquationBlock\s+id="([^"]+)"/g)].map((m) => m[1]);
  const numbered = all.filter((f) => f.id).length;
  if (numbered < ids.length && all.length === ids.length) {
    all.forEach((found, i) => (found.id = ids[i]));
  }
  // What is still without a number is read straight from the source, without its context.
  for (const m of source.matchAll(/<EquationBlock\s+id="([^"]+)">\s*\$\$([\s\S]*?)\$\$\s*<\/EquationBlock>/g)) {
    if (!all.some((f) => f.id === m[1])) all.push({ id: m[1], tex: m[2].trim(), section: "", lead: "" });
  }
  const seen = new Set<string>();
  return all
    .filter((f) => f.id && !seen.has(f.id) && seen.add(f.id))
    .sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));
}

export function buildTopicFormulasModule(): string {
  // Escaped brackets so fast-glob takes them literally.
  const files = fg.sync("app/\\[locale\\]/\\(topics\\)/*/*/content.en.mdx", { cwd: root }).sort();
  if (files.length === 0) throw new Error("no topic MDX files found");
  const lines = [
    "// AUTO-GENERATED by scripts/mcp/build-topic-formulas.ts — DO NOT EDIT.",
    "// Regenerate with: pnpm mcp:build-formulas",
    "",
    "export interface TopicFormulaText {",
    "  /** Title of the section the equation is in. */",
    "  section: string;",
    "  /** The sentence that leads to the equation. */",
    "  lead: string;",
    "}",
    "",
    "export interface TopicFormula {",
    '  /** "branch/topic". */',
    "  topic: string;",
    '  /** The number the article prints: "EQ.03". */',
    "  id: string;",
    "  tex: string;",
    "  en: TopicFormulaText;",
    "  he?: TopicFormulaText;",
    "}",
    "",
    "export const TOPIC_FORMULAS: readonly TopicFormula[] = [",
  ];
  for (const file of files) {
    const parts = file.split("/");
    const topic = `${parts[3]}/${parts[4]}`;
    const hebrewFile = path.join(root, path.dirname(file), "content.he.mdx");
    const hebrew = existsSync(hebrewFile) ? read(hebrewFile) : [];
    for (const found of read(path.join(root, file))) {
      const he = hebrew.find((f) => f.id === found.id);
      const fields = [
        `topic: ${JSON.stringify(topic)}`,
        `id: ${JSON.stringify(found.id)}`,
        `tex: ${JSON.stringify(found.tex)}`,
        `en: ${JSON.stringify({ section: found.section, lead: found.lead })}`,
      ];
      if (he) fields.push(`he: ${JSON.stringify({ section: he.section, lead: he.lead })}`);
      lines.push(`  { ${fields.join(", ")} },`);
    }
  }
  lines.push("];", "");
  return lines.join("\n");
}

if (process.argv[1]?.endsWith("build-topic-formulas.ts")) {
  const text = buildTopicFormulasModule();
  writeFile(GENERATED_PATH, text).then(() => {
    console.log(`wrote ${path.relative(root, GENERATED_PATH)} (${(text.match(/^  \{ topic:/gm) ?? []).length} equations)`);
  });
}
