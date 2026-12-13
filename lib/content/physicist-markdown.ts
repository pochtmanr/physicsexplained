import { cellText, getExhibits } from "./physicist-exhibits";
import { normalizeMajorWorks } from "./physicist-works";

function list(items: readonly string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function row(cells: readonly string[]): string {
  return `| ${cells.map((cell) => cell.replace(/\|/g, "\\|")).join(" | ")} |`;
}

/**
 * What a physicist's page shows besides the biography, as English Markdown
 * sections for the `.md` mirror.
 */
export function physicistMarkdown(
  slug: string,
  meta: Record<string, unknown>,
  baseUrl: string,
): string[] {
  const { figures, formulas, table, links } = getExhibits(slug);
  const sections: string[] = [];

  if (figures.length > 0) {
    sections.push(
      `## Pictures\n\n${figures
        .map((f) => `![${f.alt.en}](${baseUrl}${f.src})\n\n*${f.title.en}. ${f.caption.en}*`)
        .join("\n\n")}`,
    );
  }
  if (formulas.length > 0) {
    sections.push(
      `## The work in formulas\n\n${formulas.map((f) => `$$\n${f.tex}\n$$\n\n${f.text.en}`).join("\n\n")}`,
    );
  }
  if (table) {
    const lines = [
      row(table.header.map((cell) => cell.en)),
      row(table.header.map(() => "---")),
      ...table.rows.map((cells) => row(cells.map((cell) => cellText(cell, "en")))),
    ].join("\n");
    sections.push(
      [`## ${table.title.en}`, table.intro?.en, lines].filter(Boolean).join("\n\n"),
    );
  }

  const contributions = Array.isArray(meta.contributions)
    ? meta.contributions.filter((c): c is string => typeof c === "string")
    : [];
  if (contributions.length > 0) sections.push(`## Contributions\n\n${list(contributions)}`);

  const works = normalizeMajorWorks(meta.majorWorks).map(
    ({ title, year, description }) =>
      `*${title}*${year ? `, ${year}` : ""}${description ? `: ${description}` : ""}`,
  );
  if (works.length > 0) sections.push(`## Major works\n\n${list(works)}`);

  const sameAs = Array.isArray(meta.sameAs)
    ? meta.sameAs.filter((url): url is string => typeof url === "string")
    : [];
  const elsewhere = [...links.map((l) => `[${l.label.en}](${l.url}), ${l.publisher}`), ...sameAs];
  if (elsewhere.length > 0) sections.push(`## Read elsewhere\n\n${list(elsewhere)}`);

  return sections;
}
