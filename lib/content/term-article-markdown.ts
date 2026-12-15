import type { Locale } from "@/i18n/config";
import type { Block } from "./blocks";
import { blocksToMarkdown, inlinesToMarkdown, type MarkdownOptions } from "./markdown";
import { cellText } from "./physicist-exhibits";
import { formulasMarkdown, linksMarkdown, tableMarkdown } from "./physicist-markdown";
import { termBody, type TermPart } from "./term-article-blocks";
import type { TermArticle } from "./term-articles/types";
import { parseInlines } from "./term-markup";

/** Section headings; the English ones unless the caller translates them. */
export interface TermMarkdownLabels {
  definition: string;
  formulas: string;
  timeline: string;
  questions: string;
  elsewhere: string;
}

const ENGLISH_LABELS: TermMarkdownLabels = {
  definition: "Definition",
  formulas: "In formulas",
  timeline: "Timeline",
  questions: "Common questions",
  elsewhere: "Read elsewhere",
};

/**
 * A dictionary article as Markdown sections, for the `.md` mirror. English
 * unless a locale (and its section headings) is given.
 */
export function termArticleMarkdown(
  article: TermArticle,
  opts: MarkdownOptions,
  locale: Locale = "en",
  labels: TermMarkdownLabels = ENGLISH_LABELS,
): string[] {
  const body = termBody(article, locale);
  const inline = (text: string) => inlinesToMarkdown(parseInlines(text), opts);
  const parts = (list: readonly TermPart[]) =>
    blocksToMarkdown(
      list.flatMap((part): Block[] => (part.kind === "blocks" ? part.blocks : [])),
      opts,
    );

  return [
    `## ${labels.definition}\n\n${parts(body.definition)}`,
    ...body.sections.map((section) => `## ${section.title}\n\n${parts(section.parts)}`),
    ...(article.formulas.length > 0
      ? [formulasMarkdown(labels.formulas, article.formulas, locale)]
      : []),
    tableMarkdown(article.table, locale),
    `## ${labels.timeline}\n\n${article.timeline
      .map((e) => `- **${cellText(e.year, locale)}**: ${inline(e.title[locale])}. ${inline(e.text[locale])}`)
      .join("\n")}`,
    `## ${labels.questions}\n\n${article.questions
      .map((q) => `### ${q.question[locale]}\n\n${inline(q.answer[locale])}`)
      .join("\n\n")}`,
    ...(article.links.length > 0
      ? [linksMarkdown(article.links, [], locale, labels.elsewhere)]
      : []),
  ];
}
