import "server-only";
import { defaultLocale, type Locale } from "@/i18n/config";
import { birthYear } from "@/lib/content/centuries";
import { getContentEntry } from "@/lib/content/fetch";
import { normalizeMajorWorks } from "@/lib/content/physicist-works";
import { getPhysicist } from "@/lib/content/physicists";
import { parseInlines } from "@/lib/content/term-markup";
import { getTermArticle } from "@/lib/content/term-articles";
import type { TermEvent } from "@/lib/content/term-articles/types";
import { inlineText } from "@/lib/present/slides";
import { SITE } from "@/lib/seo/config";
import commonHe from "@/messages/he/common.json";

export interface TimelineEvent {
  /** The date as the page words it: "1687", "c. 287 BCE", "1905–1915". */
  when: string;
  /** The year it starts, negative for BCE; null when the wording has no number. */
  year: number | null;
  title: string;
  text: string;
}

export interface Timeline {
  kind: "physicist" | "term";
  /** The language the events are in: English when the page has no translation. */
  locale: Locale;
  title: string;
  subtitle: string;
  url: string;
  events: TimelineEvent[];
}

const localized = (value: TermEvent["year"], locale: Locale): string =>
  typeof value === "string" ? value : (value[locale] ?? value[defaultLocale]);

/** Article text without the site's link markup: "[[person:x|Name]]" reads "Name". */
const plain = (text: string): string => inlineText(parseInlines(text));

const DATED = /\s*\(((?:c\.\s*)?\d{3,4}(?:\s?[–-]\s?\d{2,4})?)\)\s*$/;

/** A contribution that ends in its year, "proved … (1918)", as an event; null without one. */
function datedContribution(value: unknown): TimelineEvent | null {
  if (typeof value !== "string") return null;
  const match = DATED.exec(value);
  if (!match) return null;
  const title = value.slice(0, match.index).trim();
  if (!title) return null;
  return {
    when: match[1],
    year: birthYear(match[1]),
    title: title.charAt(0).toUpperCase() + title.slice(1),
    text: "",
  };
}

/**
 * The women in the registry, which holds no gender. Hebrew needs it for the
 * verbs and the nationality; add a slug here with each new entry.
 */
const WOMEN: ReadonlySet<string> = new Set(["emilie-du-chatelet", "emmy-noether", "henrietta-leavitt", "vera-rubin"]);

/** The entries that are two people ("Pound and Rebka"). */
const PAIRS: ReadonlySet<string> = new Set(["pound-rebka"]);

type Who = "man" | "woman" | "pair";

const LIFE = {
  en: { born: () => "Born", died: () => "Died", physicist: (nationality: string) => `${nationality} physicist` },
  // The nationality alone, as the physicist page shows it.
  he: {
    born: (who: Who) => ({ man: "נולד", woman: "נולדה", pair: "נולדו" })[who],
    died: (who: Who) => ({ man: "נפטר", woman: "נפטרה", pair: "נפטרו" })[who],
    physicist: (nationality: string) => nationality,
  },
} as const satisfies Record<
  Locale,
  { born: (who: Who) => string; died: (who: Who) => string; physicist: (nationality: string) => string }
>;

/** "גרמני" → "גרמנית", "גרמני-אמריקני" → "גרמנית-אמריקנית". */
const feminine = (nationality: string): string =>
  nationality
    .split("-")
    .map((part) => (part.endsWith("י") ? `${part}ת` : part))
    .join("-");

const NATIONALITIES_HE: Record<string, string> = commonHe.pages.physicists.nationalities;

/**
 * A physicist's life (birth, dated works, death) in the language asked for,
 * English where the biography is not translated; null when there is no such
 * physicist.
 */
export async function physicistTimeline(slug: string, locale: Locale = defaultLocale): Promise<Timeline | null> {
  const person = getPhysicist(slug);
  if (!person) return null;
  const entry = await getContentEntry("physicist", slug, locale);
  if (!entry) return null;
  // The words around the events follow the language of the events themselves.
  const lang: Locale = entry.localeFallback || entry.locale !== locale ? defaultLocale : locale;
  const words = LIFE[lang];
  const who: Who = PAIRS.has(slug) ? "pair" : WOMEN.has(slug) ? "woman" : "man";

  const dated: TimelineEvent[] = [];
  for (const work of normalizeMajorWorks(entry.meta.majorWorks)) {
    if (!work.year) continue;
    dated.push({ when: work.year, year: birthYear(work.year), title: work.title, text: work.description });
  }
  const contributions = Array.isArray(entry.meta.contributions) ? entry.meta.contributions : [];
  for (const contribution of contributions) {
    const event = datedContribution(contribution);
    if (event) dated.push(event);
  }
  // In order of date; entries without a readable year keep their place at the end.
  dated.sort((a, b) => (a.year ?? Infinity) - (b.year ?? Infinity));

  const events: TimelineEvent[] = [
    { when: person.born, year: birthYear(person.born), title: words.born(who), text: "" },
    ...dated,
  ];
  if (person.died) {
    events.push({ when: person.died, year: birthYear(person.died), title: words.died(who), text: "" });
  }
  const nationalityHe = NATIONALITIES_HE[person.nationality];
  const nationality =
    lang !== "he" ? person.nationality : nationalityHe && who === "woman" ? feminine(nationalityHe) : nationalityHe;
  const years = `${person.born}–${person.died}`;
  return {
    kind: "physicist",
    locale: lang,
    title: entry.title,
    subtitle: nationality ? `${words.physicist(nationality)}, ${years}` : years,
    url: SITE.localizedUrl(`/physicists/${slug}`, lang),
    events,
  };
}

/** The history of a dictionary term, from its full article; null when the term has none. */
export async function termTimeline(slug: string, locale: Locale): Promise<Timeline | null> {
  const article = getTermArticle(slug);
  if (!article || article.timeline.length === 0) return null;
  const entry = await getContentEntry("glossary", slug, locale);
  if (!entry) return null;
  return {
    kind: "term",
    locale,
    title: entry.title,
    subtitle: entry.subtitle ?? "",
    url: SITE.localizedUrl(`/dictionary/${slug}`, locale),
    events: article.timeline.map((event) => {
      const when = localized(event.year, locale);
      return {
        when,
        // English wording carries the era ("BCE") whatever the language shown.
        year: birthYear(localized(event.year, defaultLocale)),
        title: plain(localized(event.title, locale)),
        text: plain(localized(event.text, locale)),
      };
    }),
  };
}

/** The timeline as Markdown, for hosts that show no widget. */
export function timelineMarkdown(timeline: Timeline): string {
  const events = timeline.events
    .map((e) => `- **${e.when}** — ${e.title}${e.text ? `: ${e.text}` : ""}`)
    .join("\n");
  const source = timeline.locale === "he" ? "מקור" : "Source";
  return [`# ${timeline.title}`, timeline.subtitle, events, `${source}: ${timeline.url}`]
    .filter(Boolean)
    .join("\n\n");
}
