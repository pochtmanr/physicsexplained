import type { Block } from "./blocks";
import { blocksToMarkdown, inlinesToMarkdown, type MarkdownOptions } from "./markdown";
import { formulasMarkdown, linksMarkdown, tableMarkdown } from "./physicist-markdown";
import { termBody, type TermPart } from "./term-article-blocks";
import type { TermArticle } from "./term-articles/types";
import { parseInlines } from "./term-markup";

/** A dictionary article as English Markdown sections, for the `.md` mirror. */
export function termArticleMarkdown(article: TermArticle, opts: MarkdownOptions): string[] {
  const body = termBody(article, "en");
  const inline = (text: string) => inlinesToMarkdown(parseInlines(text), opts);
  const parts = (list: readonly TermPart[]) =>
    blocksToMarkdown(
      list.flatMap((part): Block[] => (part.kind === "blocks" ? part.blocks : [])),
      opts,
    );
  const year = (value: TermArticle["timeline"][number]["year"]) =>
    typeof value === "string" ? value : value.en;

  return [
    `## Definition\n\n${parts(body.definition)}`,
    ...body.sections.map((section) => `## ${section.title}\n\n${parts(section.parts)}`),
    ...(article.formulas.length > 0 ? [formulasMarkdown("In formulas", article.formulas)] : []),
    tableMarkdown(article.table),
    `## Timeline\n\n${article.timeline
      .map((e) => `- **${year(e.year)}**: ${inline(e.title.en)}. ${inline(e.text.en)}`)
      .join("\n")}`,
    `## Common questions\n\n${article.questions
      .map((q) => `### ${q.question.en}\n\n${inline(q.answer.en)}`)
      .join("\n\n")}`,
    ...(article.links.length > 0 ? [linksMarkdown(article.links)] : []),
  ];
}
