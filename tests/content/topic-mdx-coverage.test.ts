import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import fg from "fast-glob";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkMath from "remark-math";
import { parseMdx } from "@/scripts/content/parse-mdx";

// Every word, formula and code run in an article must reach the stored
// blocks. This reads the Markdown tree on its own, without the parser's
// mapping, so a node type the parser mishandles shows up here.

const ROOT = path.resolve(__dirname, "../..");
const files = fg.sync("app/\\[locale\\]/\\(topics\\)/*/*/content.*.mdx", { cwd: ROOT }).sort();

interface Node {
  type: string;
  name?: string | null;
  value?: string;
  children?: Node[];
  attributes?: { name?: string; value?: string | { value?: string } | null }[];
  position?: { start: { line: number } };
}

const squash = (text: string) => text.replace(/\s+/g, "");
const isComment = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, "").trim() === "";

/** Attributes whose text is shown to readers. */
const SHOWN = new Set(["title", "caption", "tex", "latex", "alt"]);

/** Every piece of reader-facing text in the source, in order. */
function sourceText(node: Node, out: { text: string; line: number }[] = []) {
  if (node.name === "TopicHeader" || node.type === "mdxjsEsm") return out;
  const line = node.position?.start.line ?? 0;
  for (const attr of node.attributes ?? []) {
    const value = typeof attr.value === "string" ? attr.value : attr.value?.value;
    if (attr.name && SHOWN.has(attr.name) && value) out.push({ text: value, line });
  }
  if (typeof node.value === "string") {
    const isExpression = node.type === "mdxTextExpression" || node.type === "mdxFlowExpression";
    if (!isExpression) out.push({ text: node.value, line });
    else if (!isComment(node.value)) {
      out.push({ text: node.value.trim().replace(/^(["'`])([\s\S]*)\1$/, "$2"), line });
    }
  }
  for (const child of node.children ?? []) sourceText(child, out);
  return out;
}

/** All strings in the parsed blocks, in reading order. */
function storedText(value: unknown): string {
  if (typeof value === "string") return squash(value);
  if (Array.isArray(value)) return value.map(storedText).join("");
  if (value && typeof value === "object") return Object.values(value).map(storedText).join("");
  return "";
}

function dropped(source: string): string[] {
  const tree = unified().use(remarkParse).use(remarkMdx).use(remarkMath).parse(source) as Node;
  const stored = storedText(parseMdx(source).blocks);
  // Move forward through the stored text, so a short word that was dropped
  // is not excused by the same word earlier in the article.
  let from = 0;
  const missing: string[] = [];
  for (const { text, line } of sourceText(tree)) {
    const wanted = squash(text);
    if (!wanted) continue;
    const at = stored.indexOf(wanted, from);
    if (at < 0) missing.push(`line ${line}: ${text.trim()}`);
    else from = at + wanted.length;
  }
  return missing;
}

describe("topic articles", () => {
  it("finds the articles", () => {
    expect(files.length).toBeGreaterThan(200);
  });

  it.each(files)("%s keeps all its text", (file) => {
    expect(dropped(readFileSync(path.join(ROOT, file), "utf8"))).toEqual([]);
  });
});
