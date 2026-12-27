import type { Block } from "@/lib/content/blocks";
import { inlinesToMarkdown, type MarkdownOptions } from "@/lib/content/markdown";
import type { Slide } from "./slides";

export interface OutlineOptions extends MarkdownOptions {
  /** The article's address. */
  url: string;
  /** Where the same slides open ready to present. */
  presentUrl: string;
}

/** Words that end in a full stop without ending a sentence. */
const ABBREVIATION = /(?:^|[\s(])(?:e\.g|i\.e|cf|vs|etc|approx|ca|Dr|Mr|Mrs|Prof|St|No|Fig|Eq|al|[A-Z])\.$/;

/**
 * The first sentence of a paragraph of Markdown. A stop inside a formula, a
 * link, quotation marks or emphasis does not end it, nor does one after an
 * abbreviation or an initial, so what comes back always has its marks closed.
 */
export function firstSentence(markdown: string): string {
  const text = markdown.trim();
  let math = false;
  let code = false;
  let depth = 0; // [ ] and ( )
  let quoted = false; // “ ”
  let stars = 0; // open * or **
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "\\") {
      i++;
      continue;
    }
    if (ch === "`" && !math) code = !code;
    if (code) continue;
    if (ch === "$") math = !math;
    if (math) continue;
    if (ch === "[" || ch === "(") depth++;
    else if (ch === "]" || ch === ")") depth = Math.max(0, depth - 1);
    else if (ch === '"') quoted = !quoted;
    else if (ch === "“") quoted = true;
    else if (ch === "”") quoted = false;
    else if (ch === "*") {
      const run = text[i + 1] === "*" ? 2 : 1;
      stars = stars === 0 ? run : Math.max(0, stars - run);
      i += run - 1;
    }
    if (!".?!".includes(ch) && ch !== "”" && ch !== '"' && ch !== "*" && ch !== ")") continue;
    // The stop itself, or a closing mark right after it.
    if (depth > 0 || quoted || stars > 0) continue;
    const upTo = text.slice(0, i + 1);
    if (!/[.?!][”"*)]*$/.test(upTo) || !/^(?:\s|$)/.test(text.slice(i + 1))) continue;
    if (ABBREVIATION.test(upTo)) continue;
    // "… . and so on": a sentence starts with something other than a small letter.
    if (/^\s+\p{Ll}/u.test(text.slice(i + 1))) continue;
    return upTo;
  }
  return text;
}

/** Shorter than this, a sentence ("They see plenty.") says too little on its own. */
const POINT_MIN = 60;

/** What a paragraph comes to: its first sentence, with the next ones while that is too short. */
export function keyPoint(markdown: string): string {
  let rest = markdown.trim();
  let out = "";
  while (rest && out.length < POINT_MIN) {
    const sentence = keyPoint(rest);
    out = out ? `${out} ${sentence}` : sentence;
    rest = rest.slice(sentence.length).trim();
  }
  return out;
}

function points(blocks: readonly Block[], opts: OutlineOptions): string[] {
  return blocks.flatMap((block): string[] => {
    switch (block.type) {
      case "paragraph":
{
        const sentence = firstSentence(inlinesToMarkdown(block.inlines, opts));
        return sentence ? [`- ${sentence}`] : [];
      }
      case "list":
        return block.items.map((item) => `- ${inlinesToMarkdown(item, opts)}`);
      case "equation":
        return block.tex ? [`- Equation: $$${block.tex}$$`] : block.prose ? [`- ${block.prose}`] : [];
      case "figure":
        return block.content.kind === "image"
          ? [`- Picture: ${block.caption ?? block.content.alt}`]
          : [`- Live interactive figure${block.caption ? `: ${block.caption}` : ""} (runs in class mode)`];
      case "callout":
        return [`- ${block.variant} note:`, ...points(block.children, opts).map((p) => `  ${p}`)];
      case "table":
        return [
          `- Table${block.header ? `: ${block.header.map((h) => inlinesToMarkdown(h, opts)).join(" | ")}` : ""} (${block.rows.length} rows)`,
        ];
      case "heading":
        return [`- ${block.text}`];
      case "section":
        return points(block.children, opts);
    }
  });
}

/**
 * The slides as a short Markdown outline: one heading per slide with its key
 * points, equations in TeX and where the live figures are. For an assistant
 * that is asked to plan a lesson around the article.
 */
export function slidesToOutline(slides: readonly Slide[], opts: OutlineOptions): string {
  const [first] = slides;
  const lines: string[] = [
    `# Lesson outline: ${first?.title ?? ""}`,
    "",
    ...(first?.subtitle ? [first.subtitle, ""] : []),
    `${slides.length} slides. Present them with live figures at ${opts.presentUrl}`,
    `Full text: ${opts.url}`,
  ];
  slides.forEach((slide, i) => {
    const tag = slide.kind === "content" ? "" : ` (${slide.kind})`;
    lines.push("", `## ${i + 1}. ${slide.title}${tag}`);
    const body = points(slide.blocks, opts);
    if (body.length > 0) lines.push("", ...body);
  });
  return lines.join("\n") + "\n";
}
