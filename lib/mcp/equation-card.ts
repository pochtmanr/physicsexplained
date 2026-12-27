import "server-only";
import { localTitle } from "./titles";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getLiveBranches } from "@/lib/content/branches";
import type { EquationKind } from "@/lib/content/types";
import { getEquationDetails, getEquationStringsOrEnglish } from "@/lib/problems/equation-strings";
import { titleFromSlug } from "@/lib/search/build-index";
import { SITE } from "@/lib/seo/config";
import { toTitleCase } from "@/lib/seo/title";
import { richText, texHtml } from "./math-html";
import { getEquation, solvableKeys } from "./solve";
import { widgetDir, widgetLabels } from "./widgets/labels";
import type { EquationView } from "./widgets/views";

/** Everything the site says about one indexed equation, in one language. */
export interface EquationCard {
  slug: string;
  /** The language its text is in: English where the page is not translated. */
  locale: Locale;
  name: string;
  kind: EquationKind | null;
  latex: string;
  whatItSolves: string;
  whenToUse: string;
  whenNotTo: string;
  commonMistakes: string;
  validity: string | null;
  symbols: { key: string; latex: string; unit: string; value: string | null; meaning: string }[];
  forms: { solvesFor: string; latex: string }[];
  /** Symbol keys `solve_equation` can give. */
  canSolveFor: string[];
  topics: { title: string; url: string }[];
  url: string;
}

function topicLinks(slugs: readonly string[], locale: Locale): EquationCard["topics"] {
  const links: EquationCard["topics"] = [];
  for (const branch of getLiveBranches()) {
    for (const topic of branch.topics) {
      if (topic.status !== "live" || !slugs.includes(topic.slug)) continue;
      links.push({
        title: localTitle(`${branch.slug}/${topic.slug}`, toTitleCase(topic.title), locale),
        url: SITE.localizedUrl(`/${branch.slug}/${topic.slug}`, locale),
      });
    }
  }
  return links;
}

/** Null when the index has no such equation. Text falls back to English, then to the bare formula. */
export async function loadEquationCard(slug: string, locale: Locale): Promise<EquationCard | null> {
  const equation = getEquation(slug);
  if (!equation) return null;
  const found = await getEquationStringsOrEnglish(slug, locale);
  const textLocale = found?.inEnglish ? defaultLocale : locale;
  const details = found ? await getEquationDetails(slug, textLocale) : {};
  const strings = found?.strings;
  return {
    slug,
    locale: textLocale,
    name: strings?.name ?? titleFromSlug(slug),
    kind: equation.kind ?? null,
    latex: equation.latex,
    whatItSolves: strings?.whatItSolves ?? "",
    whenToUse: strings?.whenToUse ?? "",
    whenNotTo: strings?.whenNotTo ?? "",
    commonMistakes: strings?.commonMistakes ?? "",
    validity: details.validity ?? null,
    symbols: (equation.symbols ?? []).map((s) => ({
      key: s.key,
      latex: s.tex,
      unit: s.unit,
      value: s.value ?? null,
      meaning: details.symbols?.[s.key] ?? "",
    })),
    forms: (equation.forms ?? []).map((f) => ({ solvesFor: f.solvesFor, latex: f.tex })),
    canSolveFor: solvableKeys(slug),
    topics: topicLinks(equation.relatedTopicSlugs, locale),
    url: SITE.localizedUrl(`/equations/${slug}`, locale),
  };
}

/** A lead-in ("…collapses to one line:") goes before the formula it leads to. */
const leadsIn = (text: string) => /[:,]\s*$/.test(text);

/** The card as Markdown: what a host without widgets shows, and what `fetch` returns. */
export function equationMarkdown(card: EquationCard): string {
  const w = widgetLabels(card.locale);
  const formula = `$$\n${card.latex}\n$$`;
  const parts = [`# ${card.name}`, ...(leadsIn(card.whatItSolves) ? [card.whatItSolves, formula] : [formula, card.whatItSolves].filter(Boolean))];
  if (card.symbols.length > 0) {
    parts.push(
      `## ${w.symbols}\n\n` +
        card.symbols
          .map((s) => {
            const value = s.value ? ` = $${s.value}$` : "";
            const unit = s.unit === "1" ? "" : ` ${s.unit}`;
            return `- $${s.latex}$ (\`${s.key}\`)${value}${unit}${s.meaning ? `: ${s.meaning}` : ""}`;
          })
          .join("\n"),
    );
  }
  if (card.forms.length > 0) {
    parts.push(`## ${w.forms}\n\n` + card.forms.map((f) => `- $${f.latex}$`).join("\n"));
  }
  if (card.validity) parts.push(`## ${w.validity}\n\n${card.validity}`);
  if (card.whenToUse) parts.push(`## ${w.whenToUse}\n\n${card.whenToUse}`);
  if (card.whenNotTo) parts.push(`## ${w.whenNotTo}\n\n${card.whenNotTo}`);
  if (card.commonMistakes) parts.push(`## ${w.commonMistakes}\n\n${card.commonMistakes}`);
  if (card.topics.length > 0) {
    parts.push(`## ${w.topics}\n\n` + card.topics.map((t) => `- [${t.title}](${t.url})`).join("\n"));
  }
  if (card.canSolveFor.length > 0) {
    parts.push(`${w.solvesFor} ${card.canSolveFor.map((key) => `\`${key}\``).join(", ")} (solve_equation).`);
  }
  parts.push(`${w.source}: ${card.url}`);
  return parts.join("\n\n") + "\n";
}

export function equationView(card: EquationCard): EquationView {
  const { locale } = card;
  const labels = widgetLabels(locale);
  const notes = [
    { title: labels.whenToUse, text: card.whenToUse },
    { title: labels.whenNotTo, text: card.whenNotTo },
    { title: labels.commonMistakes, text: card.commonMistakes },
  ]
    .filter((note) => note.text)
    .map((note) => ({ title: note.title, text: richText(note.text) }));
  return {
    type: "equation",
    dir: widgetDir(locale),
    url: card.url,
    labels,
    name: card.name,
    kind: card.kind,
    tex: card.latex,
    formulaHtml: texHtml(card.latex, true),
    whatItSolves: richText(card.whatItSolves),
    validity: card.validity ? richText(card.validity) : null,
    symbols: card.symbols.map((s) => ({
      html: texHtml(s.latex),
      meaning: richText(s.meaning),
      unit: s.unit,
      valueHtml: s.value ? texHtml(s.value) : null,
    })),
    forms: card.forms.map((f) => ({ html: texHtml(f.latex), tex: f.latex })),
    notes,
    topics: card.topics,
  };
}
