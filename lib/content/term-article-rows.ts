/**
 * Rows for the `term_articles` table (supabase/migrations/0028_term_articles.sql):
 * a full dictionary article in one language, in the block shapes the iOS app
 * already decodes (`Block`, `Inline`).
 *
 * Pure: no database, no file system. `scripts/content/publish-term-articles.ts`
 * does the writing. Built with the page's own `termBody`, so wording, figure
 * numbers and inline links are the ones the website shows. The shape is the
 * contract the iOS app decodes (docs/ios/02-api-contracts.md §2.9); change it
 * with care.
 */
import type { Locale } from "@/i18n/config";
import type { Block, Inline } from "./blocks";
import { resolveTopics } from "./branches";
import { splitCaption } from "./figure-caption";
import { cellText } from "./physicist-exhibits";
import { termBody, type TermPart } from "./term-article-blocks";
import type { TermArticle } from "./term-articles/types";
import { parseInlines } from "./term-markup";

/** The section names, from `common.pages.dictionary` / `.physicists`. */
export interface TermArticleLabels {
  definition: string;
  formulas: string;
  timeline: string;
  questions: string;
  related: string;
  sources: string;
  /** "See it work in {figure}". */
  pictureWorks: string;
  /** "More in {topic}". */
  topicLink: string;
}

/** A part as published: a picture also carries its caption split, as the page shows it. */
export type PublishedTermPart =
  | Extract<TermPart, { kind: "blocks" }>
  | (Extract<TermPart, { kind: "picture" }> & { title: string; text: string });

export interface PublishedTermArticle {
  labels: TermArticleLabels;
  definition: PublishedTermPart[];
  sections: { title: string; parts: PublishedTermPart[] }[];
  formulas: {
    tex: string;
    text: string;
    topic: { branchSlug: string; topicSlug: string; title: string } | null;
  }[];
  /** The table as a table block, with its title and intro beside it. */
  table: { title: string; intro: string | null; block: Extract<Block, { type: "table" }> };
  timeline: { year: string; title: Inline[]; text: Inline[] }[];
  questions: { question: string; answer: Inline[] }[];
  /** Slugs of related dictionary terms, closest first. */
  related: string[];
  links: { url: string; label: string; publisher: string }[];
}

const plain = (text: string): Inline[] => [text];

function publishParts(parts: readonly TermPart[]): PublishedTermPart[] {
  return parts.map((part) => {
    if (part.kind === "blocks") return part;
    const { title, text } = splitCaption(part.caption);
    return { ...part, title, text };
  });
}

export function termArticleRow(
  article: TermArticle,
  locale: Locale,
  labels: TermArticleLabels,
): PublishedTermArticle {
  const body = termBody(article, locale);
  return {
    labels,
    definition: publishParts(body.definition),
    sections: body.sections.map((s) => ({ title: s.title, parts: publishParts(s.parts) })),
    formulas: article.formulas.map((formula) => {
      const topic = formula.topic ? resolveTopics([formula.topic])[0] : undefined;
      return {
        tex: formula.tex,
        text: formula.text[locale],
        topic: topic
          ? { branchSlug: topic.branch.slug, topicSlug: topic.topic.slug, title: topic.topic.title }
          : null,
      };
    }),
    table: {
      title: article.table.title[locale],
      intro: article.table.intro ? article.table.intro[locale] : null,
      block: {
        type: "table",
        header: article.table.header.map((cell) => plain(cell[locale])),
        rows: article.table.rows.map((row) => row.map((cell) => plain(cellText(cell, locale)))),
      },
    },
    timeline: article.timeline.map((event) => ({
      year: cellText(event.year, locale),
      title: parseInlines(event.title[locale]),
      text: parseInlines(event.text[locale]),
    })),
    questions: article.questions.map((q) => ({
      question: q.question[locale],
      answer: parseInlines(q.answer[locale]),
    })),
    related: [...article.related],
    links: article.links.map((link) => ({
      url: link.url,
      label: link.label[locale],
      publisher: link.publisher,
    })),
  };
}

/** The section names out of a locale's `common.json`, or null if one is missing. */
export function termArticleLabels(common: unknown): TermArticleLabels | null {
  const pages = (common as { pages?: Record<string, Record<string, unknown>> })?.pages;
  const dict = pages?.dictionary;
  const people = pages?.physicists;
  const pick = (from: Record<string, unknown> | undefined, key: string) =>
    typeof from?.[key] === "string" ? (from[key] as string) : null;
  const labels = {
    definition: pick(dict, "sectionDefinition"),
    formulas: pick(dict, "sectionFormulas"),
    timeline: pick(dict, "sectionTimeline"),
    questions: pick(dict, "sectionQuestions"),
    related: pick(dict, "sectionRelated"),
    sources: pick(people, "sectionElsewhere"),
    pictureWorks: pick(dict, "pictureWorks"),
    topicLink: pick(people, "topicLink"),
  };
  return Object.values(labels).every((v) => v !== null) ? (labels as TermArticleLabels) : null;
}
