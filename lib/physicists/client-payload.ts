// lib/physicists/client-payload.ts — one physicist's page, beyond the stored
// biography, for clients without the web bundle (the iOS app). The portrait,
// exhibits, terms and related topics are repo data; the dates, contributions
// and works come from the content_entries row the caller has read. Built here,
// without a request, so it can be tested without a database.
import type { Locale } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";
import { resolveTopics } from "@/lib/content/branches";
import { getPhysicist } from "@/lib/content/physicists";
import { getPortrait, type ImageCredit } from "@/lib/content/physicist-portraits";
import { cellText, getExhibits } from "@/lib/content/physicist-exhibits";
import { getPhysicistTerms } from "@/lib/content/physicist-terms";
import { normalizeMajorWorks } from "@/lib/content/physicist-works";
import type { MajorWork } from "@/lib/content/types";

export interface PayloadTopic {
  branchSlug: string;
  topicSlug: string;
  /** The topic's title as the web shows it in a link. */
  title: string;
  branchTitle: string;
}

export interface PhysicistPayload {
  slug: string;
  locale: Locale;
  born: string;
  died: string;
  nationality: string;
  portrait: {
    src: string;
    width: number;
    height: number;
    focusX: number;
    focusY: number;
    note: string | null;
    /** Null for the site's own portraits, which have no recorded source. */
    credit: ImageCredit | null;
  } | null;
  figures: {
    src: string;
    width: number;
    height: number;
    beside: "biography" | "formulas";
    at: number;
    title: string;
    caption: string;
    alt: string;
    term: string | null;
    credit: ImageCredit;
  }[];
  formulas: { tex: string; text: string; topic: PayloadTopic | null }[];
  table: { title: string; intro: string | null; header: string[]; rows: string[][] } | null;
  links: { url: string; label: string; publisher: string }[];
  contributions: string[];
  works: MajorWork[];
  /** Dictionary terms for their work, in the page's order. */
  terms: { slug: string; title: string }[];
  relatedTopics: PayloadTopic[];
}

export interface PayloadInput {
  slug: string;
  locale: Locale;
  /** The row's `meta`, in this locale (or the English fallback). */
  meta: Record<string, unknown>;
  /** `sameAs` from the English row, which alone carries it. */
  sameAs: readonly string[];
  /** Titles of the glossary terms, by slug, in this locale. */
  termTitles: ReadonlyMap<string, string>;
  /** The physicist's display name, for the encyclopedia link labels. */
  name: string;
  /** "Wikipedia (English)", "Wikidata", in this locale. */
  publishers: { wikipedia: string; wikidata: string };
}

/** Site-relative paths become absolute; storage URLs pass through. */
export function absoluteUrl(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${SITE.baseUrl}${src.startsWith("/") ? "" : "/"}${src}`;
}

function topicOf(refs: Parameters<typeof resolveTopics>[0]): PayloadTopic[] {
  return resolveTopics(refs).map(({ branch, topic }) => ({
    branchSlug: branch.slug,
    topicSlug: topic.slug,
    title: topic.title,
    branchTitle: branch.title,
  }));
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

/** The slugs of the terms a physicist's page needs titles for. */
export function payloadTermSlugs(slug: string): string[] {
  const figureTerms = getExhibits(slug).figures.flatMap((f) => (f.term ? [f.term] : []));
  return [...new Set([...getPhysicistTerms(slug), ...figureTerms])];
}

export function buildPhysicistPayload(input: PayloadInput): PhysicistPayload {
  const { slug, locale, meta, termTitles } = input;
  const exhibits = getExhibits(slug);
  const portrait = getPortrait(slug);
  const str = (v: unknown) => (typeof v === "string" ? v : "");

  const links = [
    ...exhibits.links.map((link) => ({ url: link.url, label: link.label[locale], publisher: link.publisher })),
    ...input.sameAs.flatMap((url) => {
      if (url.includes("en.wikipedia.org/")) return [{ url, label: input.name, publisher: input.publishers.wikipedia }];
      if (url.includes("wikidata.org/")) return [{ url, label: input.name, publisher: input.publishers.wikidata }];
      return [];
    }),
  ];

  return {
    slug,
    locale,
    born: str(meta.born),
    died: str(meta.died),
    nationality: str(meta.nationality),
    portrait: portrait && {
      src: absoluteUrl(portrait.src),
      width: portrait.width,
      height: portrait.height,
      focusX: portrait.focusX,
      focusY: portrait.focusY,
      note: portrait.note,
      credit: portrait.source,
    },
    figures: exhibits.figures.map((f) => ({
      src: absoluteUrl(f.src),
      width: f.width,
      height: f.height,
      beside: f.beside,
      at: f.at,
      title: f.title[locale],
      caption: f.caption[locale],
      alt: f.alt[locale],
      term: f.term ?? null,
      credit: f.source,
    })),
    formulas: exhibits.formulas.map((f) => ({
      tex: f.tex,
      text: f.text[locale],
      topic: f.topic ? (topicOf([f.topic])[0] ?? null) : null,
    })),
    table: exhibits.table
      ? {
          title: exhibits.table.title[locale],
          intro: exhibits.table.intro?.[locale] ?? null,
          header: exhibits.table.header.map((h) => h[locale]),
          rows: exhibits.table.rows.map((row) => row.map((cell) => cellText(cell, locale))),
        }
      : null,
    links,
    contributions: strings(meta.contributions),
    works: normalizeMajorWorks(meta.majorWorks),
    // A term without a published entry is left out, as on the web.
    terms: getPhysicistTerms(slug).flatMap((t) => {
      const title = termTitles.get(t);
      return title ? [{ slug: t, title }] : [];
    }),
    relatedTopics: topicOf(getPhysicist(slug)?.relatedTopics ?? []),
  };
}
