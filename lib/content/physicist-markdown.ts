import type { Locale } from "@/i18n/config";
import {
  cellText,
  getExhibits,
  type ExhibitFormula,
  type ExhibitLink,
  type ExhibitTable,
} from "./physicist-exhibits";
import { normalizeMajorWorks } from "./physicist-works";

function list(items: readonly string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function row(cells: readonly string[]): string {
  return `| ${cells.map((cell) => cell.replace(/\|/g, "\\|")).join(" | ")} |`;
}

export function formulasMarkdown(
  title: string,
  formulas: readonly ExhibitFormula[],
  locale: Locale = "en",
): string {
  return `## ${title}\n\n${formulas.map((f) => `$$\n${f.tex}\n$$\n\n${f.text[locale]}`).join("\n\n")}`;
}

export function tableMarkdown(table: ExhibitTable, locale: Locale = "en"): string {
  const lines = [
    row(table.header.map((cell) => cell[locale])),
    row(table.header.map(() => "---")),
    ...table.rows.map((cells) => row(cells.map((cell) => cellText(cell, locale)))),
  ].join("\n");
  return [`## ${table.title[locale]}`, table.intro?.[locale], lines].filter(Boolean).join("\n\n");
}

export function linksMarkdown(
  links: readonly ExhibitLink[],
  more: readonly string[] = [],
  locale: Locale = "en",
  title = "Read elsewhere",
): string {
  return `## ${title}\n\n${list([
    ...links.map((l) => `[${l.label[locale]}](${l.url}), ${l.publisher}`),
    ...more,
  ])}`;
}

/** The section headings of a physicist's Markdown, as the page names them. */
export interface PhysicistLabels {
  pictures: string;
  formulas: string;
  contributions: string;
  majorWorks: string;
  elsewhere: string;
}

const ENGLISH_LABELS: PhysicistLabels = {
  pictures: "Pictures",
  formulas: "The work in formulas",
  contributions: "Contributions",
  majorWorks: "Major works",
  elsewhere: "Read elsewhere",
};

/**
 * What a physicist's page shows besides the biography, as Markdown sections
 * for the `.md` mirror and the connector. English unless a locale and its
 * headings are given; `meta` is then the translated entry's.
 */
export function physicistMarkdown(
  slug: string,
  meta: Record<string, unknown>,
  baseUrl: string,
  locale: Locale = "en",
  labels: PhysicistLabels = ENGLISH_LABELS,
): string[] {
  const { figures, formulas, table, links } = getExhibits(slug);
  const sections: string[] = [];

  if (figures.length > 0) {
    sections.push(
      `## ${labels.pictures}\n\n${figures
        .map((f) => `![${f.alt[locale]}](${baseUrl}${f.src})\n\n*${f.title[locale]}. ${f.caption[locale]}*`)
        .join("\n\n")}`,
    );
  }
  if (formulas.length > 0) {
    sections.push(formulasMarkdown(labels.formulas, formulas, locale));
  }
  if (table) sections.push(tableMarkdown(table, locale));

  const contributions = Array.isArray(meta.contributions)
    ? meta.contributions.filter((c): c is string => typeof c === "string")
    : [];
  if (contributions.length > 0) sections.push(`## ${labels.contributions}\n\n${list(contributions)}`);

  const works = normalizeMajorWorks(meta.majorWorks).map(
    ({ title, year, description }) =>
      `*${title}*${year ? `, ${year}` : ""}${description ? `: ${description}` : ""}`,
  );
  if (works.length > 0) sections.push(`## ${labels.majorWorks}\n\n${list(works)}`);

  const sameAs = Array.isArray(meta.sameAs)
    ? meta.sameAs.filter((url): url is string => typeof url === "string")
    : [];
  if (links.length + sameAs.length > 0) sections.push(linksMarkdown(links, sameAs, locale, labels.elsewhere));

  return sections;
}
