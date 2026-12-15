import type { Block } from "@/lib/content/blocks";
import { inlinesToMarkdown, type MarkdownOptions } from "@/lib/content/markdown";
import type { Slide } from "./slides";

export interface OutlineOptions extends MarkdownOptions {
  /** The article's address. */
  url: string;
  /** Where the same slides open ready to present. */
  presentUrl: string;
}

/** The first sentence of a paragraph, without cutting inside a formula. */
function firstSentence(markdown: string): string {
  let inMath = false;
  for (let i = 0; i < markdown.length; i++) {
    const ch = markdown[i];
    if (ch === "$") inMath = !inMath;
    if (!inMath && (ch === "." || ch === "?" || ch === "!") && /\s|$/.test(markdown[i + 1] ?? "")) {
      return markdown.slice(0, i + 1);
    }
  }
  return markdown;
}

function points(blocks: readonly Block[], opts: OutlineOptions): string[] {
  return blocks.flatMap((block): string[] => {
    switch (block.type) {
      case "paragraph":
        return [`- ${firstSentence(inlinesToMarkdown(block.inlines, opts))}`];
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
