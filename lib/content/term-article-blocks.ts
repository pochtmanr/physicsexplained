import type { Locale } from "@/i18n/config";
import type { Block } from "./blocks";
import type { TermArticle, TermBlock } from "./term-articles/types";
import { parseInlines } from "./term-markup";

/** A run of ordinary blocks, or one of the term's own pictures. */
export type TermPart =
  | { kind: "blocks"; blocks: Block[] }
  | {
      kind: "picture";
      index: number;
      caption: string;
      size: readonly [number, number];
      focus?: string;
      /** The number of the figure that shows it at work, e.g. "FIG.1". */
      works?: string;
    };

export interface TermBody {
  definition: TermPart[];
  sections: { title: string; parts: TermPart[] }[];
}

/** The article's text in one language, with its figures numbered in order. */
export function termBody(article: TermArticle, locale: Locale): TermBody {
  let figures = 0;
  const figureTag = (n: number) => `${locale === "he" ? "איור " : "FIG."}${n}`;
  const scenes = [article.definition, ...article.sections.map((s) => s.blocks)]
    .flat()
    .flatMap((block) => ("scene" in block ? [block.scene] : []));

  const toParts = (source: readonly TermBlock[]): TermPart[] => {
    const parts: TermPart[] = [];
    const push = (block: Block) => {
      const last = parts.at(-1);
      if (last?.kind === "blocks") last.blocks.push(block);
      else parts.push({ kind: "blocks", blocks: [block] });
    };
    for (const block of source) {
      if ("heading" in block) {
        push({ type: "heading", level: 3, text: block.heading[locale] });
      } else if ("scene" in block) {
        figures += 1;
        push({
          type: "figure",
          caption: `${figureTag(figures)} — ${block.caption[locale]}`,
          content: { kind: "simulation", component: block.scene },
        });
      } else if ("picture" in block) {
        const { picture: index, caption, size, focus, works } = block;
        const at = works ? scenes.indexOf(works) : -1;
        parts.push({
          kind: "picture",
          index,
          caption: caption[locale],
          size,
          focus,
          works: at < 0 ? undefined : figureTag(at + 1),
        });
      } else {
        push({ type: "paragraph", inlines: parseInlines(block[locale]) });
      }
    }
    return parts;
  };

  // In reading order, so the numbers run down the page.
  const definition = toParts(article.definition);
  const sections = article.sections.map((section) => ({
    title: section.title[locale],
    parts: toParts(section.blocks),
  }));
  return { definition, sections };
}
