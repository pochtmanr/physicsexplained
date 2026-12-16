import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { getContentEntriesByKind, type ContentEntry } from "@/lib/content/fetch";
import type { GlossaryCategory } from "@/lib/content/types";
import clsx from "clsx";
import { PAGE_SHELL } from "@/lib/layout";
import { Pagination } from "@/components/ui/pagination";
import { PageHero } from "@/components/layout/page-hero";
import { BookOpen, LayoutDashboard } from "@/components/ui/icons";
import type { CSSProperties } from "react";
import { DictionarySearch } from "@/components/dictionary/dictionary-search";
import { fold } from "@/lib/search/match";
import {
  CHIP_TEXT,
  ChipBar,
  chipClass,
  chipCountClass,
  chipIconClass,
} from "@/components/layout/chip-bar";
import surface from "@/components/sections/surface.module.css";
import { EntryCard } from "@/components/layout/entry-card";
import { CATEGORY_ICON } from "@/components/dictionary/category-icon";
import { GLOSSARY } from "@/lib/content/glossary";
import {
  GLOSSARY_CATEGORIES as CATEGORIES,
  GLOSSARY_CATEGORY_COLOR,
  isGlossaryCategory,
} from "@/lib/content/glossary-categories";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { buildCollectionPageJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const [tNav, tPage] = await Promise.all([
    getTranslations({ locale, namespace: "common.footer" }),
    getTranslations({ locale, namespace: "common.pages.dictionary" }),
  ]);
  return buildPageMetadata({
    path: "/dictionary",
    locale,
    title: tNav("dictionary"),
    description: tPage("subtitle"),
  });
}

type CategoryFilter = GlossaryCategory | "all";

const PER_PAGE = 30;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function readCategory(value: unknown): GlossaryCategory | null {
  return isGlossaryCategory(value) ? value : null;
}

function parseFilter(raw: string | string[] | undefined): CategoryFilter {
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (v && CATEGORIES.includes(v as GlossaryCategory)) {
    return v as GlossaryCategory;
  }
  return "all";
}

function parsePage(raw: string | string[] | undefined): number {
  const v = Array.isArray(raw) ? raw[0] : raw;
  const n = parseInt(v ?? "1", 10);
  return Number.isFinite(n) && n >= 1 ? n : 1;
}

function parseQuery(raw: string | string[] | undefined): string {
  const v = Array.isArray(raw) ? raw[0] : raw;
  return (v ?? "").trim().slice(0, 80);
}

function buildHref(filter: CategoryFilter, page: number, q = ""): string {
  const params = new URLSearchParams();
  if (filter !== "all") params.set("category", filter);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return `/dictionary${qs ? `?${qs}` : ""}`;
}

export default async function DictionaryIndexPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string | string[]; page?: string | string[]; q?: string | string[] }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);

  const selected: CategoryFilter = parseFilter(sp.category);
  const requestedPage = parsePage(sp.page);
  const query = parseQuery(sp.q);
  const words = fold(query).split(/\s+/).filter(Boolean);

  const [t, tSearch, all] = await Promise.all([
    getTranslations("common.pages.dictionary"),
    getTranslations("common.search"),
    getContentEntriesByKind("glossary", locale),
  ]);

  const sorted: ContentEntry[] = [...all].sort((a, b) =>
    a.title.localeCompare(b.title, locale),
  );

  const counts: Record<GlossaryCategory, number> = {
    concept: 0,
    phenomenon: 0,
    instrument: 0,
    unit: 0,
  };
  // The search narrows every category; the chip counts follow it.
  const searched =
    words.length === 0
      ? sorted
      : sorted.filter((e) => {
          const text = fold(`${e.title} ${e.subtitle ?? ""} ${e.slug.replace(/-/g, " ")}`);
          return words.every((w) => text.includes(w));
        });
  for (const e of searched) {
    const cat = readCategory(e.meta.category);
    if (cat) counts[cat]++;
  }

  const filtered =
    selected === "all"
      ? searched
      : searched.filter((e) => readCategory(e.meta.category) === selected);

  const total = sorted.length;
  const filteredTotal = filtered.length;
  const totalPages = Math.max(1, Math.ceil(filteredTotal / PER_PAGE));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (currentPage - 1) * PER_PAGE;
  const pageEntries = filtered.slice(start, start + PER_PAGE);

  const tabs: { value: CategoryFilter; label: string; count: number }[] = [
    { value: "all", label: t("filterAll"), count: searched.length },
    ...CATEGORIES.map((c) => ({
      value: c as CategoryFilter,
      label: t(`categoryLabels.${c}`),
      count: counts[c],
    })),
  ];

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd
        data={buildCollectionPageJsonLd({
          url: SITE.localizedUrl("/dictionary", locale),
          name: "Dictionary",
          description:
            "Instruments, concepts, and phenomena referenced across the site.",
          numberOfItems: GLOSSARY.length,
        })}
      />
      <PageHero icon={BookOpen}
        title={t("title")}
        intro={t("subtitle")}
        meta={t("statsFiltered", {
          shown: filteredTotal,
          total,
          page: currentPage,
          pages: totalPages,
        })}
      >
        <DictionarySearch
          initialQuery={query}
          category={selected === "all" ? null : selected}
          label={t("searchLabel")}
          placeholder={t("searchPlaceholder")}
          clearLabel={tSearch("clearLabel")}
        />
      </PageHero>

      <ChipBar label={t("filterLabel")}>
        {tabs.map((tab) => {
          const isActive = tab.value === selected;
          const Icon = tab.value === "all" ? LayoutDashboard : CATEGORY_ICON[tab.value];
          return (
            <Link
              key={tab.value}
              href={buildHref(tab.value, 1, query)}
              aria-current={isActive ? "true" : undefined}
              // Each category has its own colour; "All" keeps the site's cyan.
              style={
                tab.value === "all"
                  ? undefined
                  : ({ "--chip": `var(${GLOSSARY_CATEGORY_COLOR[tab.value]})` } as CSSProperties)
              }
              className={chipClass(isActive, { solid: true })}
              title={tab.label}
            >
              <Icon size={14} aria-hidden="true" className={chipIconClass(isActive)} />
              <span className={CHIP_TEXT}>{tab.label}</span>
              <span className={chipCountClass(isActive, { solid: true })}>{tab.count}</span>
            </Link>
          );
        })}
      </ChipBar>

      <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
        <div className={clsx(surface.shell, "p-2 md:p-4")}>
          <div className={clsx(surface.tray, "p-2 md:p-3")}>
            {pageEntries.length === 0 ? (
              <p className="px-4 py-12 text-center text-[var(--color-fg-2)] md:py-16">
                {query ? t("searchEmpty") : t("emptyCategory")}
              </p>
            ) : (
              // Same columns and card size as the topics on a branch page.
              <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
                {pageEntries.map((entry) => {
                  const category = readCategory(entry.meta.category);
                  return (
                    <li key={entry.slug}>
                      <EntryCard
                        href={`/dictionary/${entry.slug}`}
                        heading="h2"
                        title={entry.title}
                        body={entry.subtitle ?? undefined}
                        icon={category ? CATEGORY_ICON[category] : BookOpen}
                        label={category ? t(`categorySingular.${category}`) : undefined}
                        accent={category ? `var(${GLOSSARY_CATEGORY_COLOR[category]})` : undefined}
                      />
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <Pagination
            page={currentPage}
            pages={totalPages}
            href={(n) => buildHref(selected, n, query)}
            labels={{
              nav: t("paginationLabel"),
              previous: t("pagePrevious"),
              next: t("pageNext"),
              page: (n) => t("pageGoTo", { page: n }),
              status: t("pageLabel", { page: currentPage, pages: totalPages }),
            }}
          />
        </div>
      </section>
    </main>
  );
}
