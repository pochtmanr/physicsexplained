import type { CSSProperties } from "react";
import type { Metadata } from "next";
import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { locales } from "@/i18n/config";
import { BOOKS, BOOK_LEVELS, BOOK_LEVEL_COLOR } from "@/lib/content/books";
import { getContentEntriesBySlug } from "@/lib/content/fetch";
import type { BookLevel } from "@/lib/content/types";
import { PAGE_SHELL } from "@/lib/layout";
import { PageHero } from "@/components/layout/page-hero";
import { ChipBar, chipClass, chipCountClass, chipIconClass } from "@/components/layout/chip-bar";
import {
  ArrowRight,
  BookOpen,
  Books,
  GraduationCap,
  Sigma,
  type AppIcon,
} from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { buildCollectionPageJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";

const LEVEL_ICON: Readonly<Record<BookLevel, AppIcon>> = {
  popular: BookOpen,
  undergraduate: GraduationCap,
  graduate: Sigma,
};

interface BookText {
  title: string;
  author: string;
  why: string;
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "library" });
  return buildPageMetadata({
    path: "/library",
    locale,
    title: t("title"),
    description: t("metaDescription"),
    realLocales: locales,
  });
}

/**
 * Names of the authors who have a page on the site, by slug. The list still
 * shows without them: a book then has no link to its author.
 */
async function authorNames(locale: string): Promise<Map<string, string>> {
  const slugs = [...new Set(BOOKS.flatMap((b) => (b.physicist ? [b.physicist] : [])))];
  try {
    const entries = await getContentEntriesBySlug("physicist", slugs, locale);
    return new Map(entries.map((e) => [e.slug, e.title]));
  } catch {
    return new Map();
  }
}

export default async function LibraryPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, names] = await Promise.all([getTranslations("library"), authorNames(locale)]);
  const items = t.raw("items") as Record<string, BookText | undefined>;

  const groups = BOOK_LEVELS.map((level) => ({
    level,
    books: BOOKS.filter((b) => b.level === level),
  }));

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd
        data={buildCollectionPageJsonLd({
          url: SITE.localizedUrl("/library", locale),
          name: t("title"),
          description: t("metaDescription"),
          numberOfItems: BOOKS.length,
        })}
      />
      <PageHero
        icon={Books}
        title={t("title")}
        intro={t("subtitle")}
        meta={t("stats", { count: BOOKS.length, levels: BOOK_LEVELS.length })}
      />

      <ChipBar label={t("levelsNav")}>
        {groups.map(({ level, books }) => {
          const Icon = LEVEL_ICON[level];
          return (
            <a
              key={level}
              href={`#level-${level}`}
              style={{ "--chip": `var(${BOOK_LEVEL_COLOR[level]})` } as CSSProperties}
              className={chipClass(false, { solid: true })}
            >
              <Icon size={14} aria-hidden="true" className={chipIconClass(false)} />
              {t(`levels.${level}.label`)}
              <span className={chipCountClass(false, { solid: true })}>{books.length}</span>
            </a>
          );
        })}
      </ChipBar>

      {groups.map(({ level, books }) => {
        const Icon = LEVEL_ICON[level];
        const color = `var(${BOOK_LEVEL_COLOR[level]})`;
        return (
          <section
            key={level}
            id={`level-${level}`}
            aria-labelledby={`level-${level}-title`}
            // Clears the nav, the sticky chip bar under it, and a little air.
            className={`${PAGE_SHELL} mt-2 scroll-mt-[calc(var(--nav-h)+4.5rem)] md:mt-4`}
          >
            <div className={clsx(surface.shell, "p-2 md:p-4")}>
              <header className="flex items-end justify-between gap-4 px-4 pt-7 pb-5 md:px-8 md:pt-10 md:pb-7">
                <div className="min-w-0">
                  <h2
                    id={`level-${level}-title`}
                    className="flex items-center gap-3 text-2xl leading-[1.1] tracking-tight text-[var(--color-fg-0)] md:text-3xl xl:text-4xl"
                  >
                    <Icon aria-hidden="true" size={28} className="shrink-0" style={{ color }} />
                    <span className="min-w-0">{t(`levels.${level}.title`)}</span>
                  </h2>
                  <p className="mt-3 max-w-[60ch] text-sm text-[var(--color-fg-1)] md:text-base">
                    {t(`levels.${level}.intro`)}
                  </p>
                </div>
                <span className="shrink-0 pb-1 ui-eyebrow text-xs tabular-nums text-[var(--color-fg-3)]">
                  {books.length}
                </span>
              </header>
              <div className={clsx(surface.tray, "p-2 md:p-3")}>
                <ol className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
                  {books.map((book, i) => {
                    const text = items[book.slug];
                    if (!text) return null;
                    const authorName = book.physicist ? names.get(book.physicist) : undefined;
                    return (
                      <li
                        key={book.slug}
                        className={clsx(surface.card, "flex h-full flex-col p-5 md:p-6")}
                      >
                        <div className="flex items-center justify-between gap-3 ui-eyebrow text-xs tabular-nums">
                          <span style={{ color }}>{String(i + 1).padStart(2, "0")}</span>
                          <span className="text-[var(--color-fg-3)]">{book.year}</span>
                        </div>
                        {/* Titles left in English stay left-to-right inside a Hebrew page. */}
                        <h3
                          dir="auto"
                          className="mt-4 font-display text-xl leading-[1.2] tracking-tight text-[var(--color-fg-0)] text-start break-words"
                        >
                          {text.title}
                        </h3>
                        <p className="mt-1.5 text-sm font-medium text-[var(--color-fg-2)]">
                          {text.author}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--color-fg-1)]">
                          {text.why}
                        </p>
                        {book.physicist && authorName ? (
                          <p className="mt-auto pt-4">
                            <Link
                              href={`/physicists/${book.physicist}`}
                              className="nav-link inline-flex items-center gap-1.5 rounded-full text-[13px] font-medium text-[var(--color-cyan)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
                            >
                              {t("authorPage", { name: authorName })}
                              <ArrowRight aria-hidden="true" size={13} className="shrink-0 rtl:-scale-x-100" />
                            </Link>
                          </p>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
