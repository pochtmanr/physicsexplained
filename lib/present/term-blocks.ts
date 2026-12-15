import type { Locale } from "@/i18n/config";
import type { Block, Inline } from "@/lib/content/blocks";
import { cellText } from "@/lib/content/physicist-exhibits";
import { termBody, type TermPart } from "@/lib/content/term-article-blocks";
import type { TermArticle } from "@/lib/content/term-articles/types";
import { parseInlines } from "@/lib/content/term-markup";

/** Section titles the page takes from its messages. */
export interface TermLabels {
  definition: string;
  history: string;
  formulas: string;
  timeline: string;
}

export interface TermQuestionText {
  question: string;
  answer: Inline[];
}

export interface TermDocument {
  blocks: Block[];
  /** Kept apart from the blocks: slides show a question before its answer. */
  questions: TermQuestionText[];
}

/**
 * A full dictionary article as ordinary content blocks, so slides and the
 * handout render it the same way as a topic. `pictures` are the term's own
 * picture addresses, in the order the article counts them.
 */
export function termArticleToBlocks(
  article: TermArticle,
  locale: Locale,
  pictures: readonly string[],
  labels: TermLabels,
): TermDocument {
  const body = termBody(article, locale);
  const flatten = (parts: readonly TermPart[]): Block[] =>
    parts.flatMap((part): Block[] => {
      if (part.kind === "blocks") return part.blocks;
      const src = pictures[part.index];
      return src
        ? [{ type: "figure", caption: part.caption, content: { kind: "image", src, alt: part.caption } }]
        : [];
    });

  let index = 0;
  const section = (title: string, children: Block[]): Block => ({
    type: "section",
    index: ++index,
    title,
    children,
  });

  const blocks: Block[] = [
    section(labels.definition, flatten(body.definition)),
    ...body.sections.map((s) => section(s.title, flatten(s.parts))),
  ];

  if (article.formulas.length > 0) {
    blocks.push(
      section(
        labels.formulas,
        article.formulas.flatMap((f): Block[] => [
          { type: "equation", tex: f.tex },
          { type: "paragraph", inlines: parseInlines(f.text[locale]) },
        ]),
      ),
    );
  }

  const { table } = article;
  blocks.push(
    section(table.title[locale], [
      ...(table.intro ? [{ type: "paragraph", inlines: parseInlines(table.intro[locale]) } as Block] : []),
      {
        type: "table",
        header: table.header.map((cell) => parseInlines(cell[locale])),
        rows: table.rows.map((row) => row.map((cell) => parseInlines(cellText(cell, locale)))),
      },
    ]),
  );

  if (article.timeline.length > 0) {
    blocks.push(
      section(labels.timeline, [
        {
          type: "list",
          ordered: false,
          items: article.timeline.map((event): Inline[] => [
            { kind: "strong", inlines: [cellText(event.year, locale)] },
            " — ",
            ...parseInlines(event.title[locale]),
            ". ",
            ...parseInlines(event.text[locale]),
          ]),
        },
      ]),
    );
  }

  return {
    blocks,
    questions: article.questions.map((q) => ({
      question: q.question[locale],
      answer: parseInlines(q.answer[locale]),
    })),
  };
}

const IMAGE_MARKER = /^\[\[image:(\d+)\]\]$/;

/**
 * A term that has no full article: the paragraphs stored for it, which mark
 * subheadings with `## ` and pictures with `[[image:n]]`.
 */
export function shortTermToBlocks(
  definition: readonly string[],
  history: readonly string[],
  images: readonly { src: string; caption?: string }[],
  fallbackAlt: string,
  labels: TermLabels,
): Block[] {
  const convert = (texts: readonly string[]): Block[] =>
    texts.flatMap((text): Block[] => {
      const marker = text.match(IMAGE_MARKER);
      if (marker) {
        const image = images[Number(marker[1])];
        return image
          ? [
              {
                type: "figure",
                caption: image.caption,
                content: { kind: "image", src: image.src, alt: image.caption ?? fallbackAlt },
              },
            ]
          : [];
      }
      if (text.startsWith("### ")) return [{ type: "heading", level: 4, text: text.slice(4) }];
      if (text.startsWith("## ")) return [{ type: "heading", level: 3, text: text.slice(3) }];
      return [{ type: "paragraph", inlines: parseInlines(text) }];
    });

  const blocks: Block[] = [];
  let index = 0;
  if (definition.length > 0) {
    blocks.push({ type: "section", index: ++index, title: labels.definition, children: convert(definition) });
  }
  if (history.length > 0) {
    blocks.push({ type: "section", index: ++index, title: labels.history, children: convert(history) });
  }
  return blocks;
}
