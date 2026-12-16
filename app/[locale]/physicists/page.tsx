import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { getContentEntriesByKind } from "@/lib/content/fetch";
import type { ContentEntry } from "@/lib/content/fetch";
import clsx from "clsx";
import { PAGE_SHELL } from "@/lib/layout";
import { PageHero } from "@/components/layout/page-hero";
import { UserRound } from "@/components/ui/icons";
import { ListSearch } from "@/components/ui/list-search";
import { CenturyBar } from "@/components/layout/century-bar";
import surface from "@/components/sections/surface.module.css";
import dict from "@/components/dictionary/dictionary.module.css";
import { PHYSICISTS } from "@/lib/content/physicists";
import { getPortrait, initials } from "@/lib/content/physicist-portraits";
import {
  buildCenturyLabel,
  centurySlug,
  getCentury,
} from "@/lib/content/centuries";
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
    getTranslations({ locale, namespace: "common.pages.physicists" }),
  ]);
  return buildPageMetadata({
    path: "/physicists",
    locale,
    title: tNav("physicists"),
    description: tPage("subtitle"),
  });
}

interface CenturyBlock {
  century: number;
  slug: string;
  label: string;
  entries: ContentEntry[];
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function PhysicistsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tSearch, all, messages] = await Promise.all([
    getTranslations("common.pages.physicists"),
    getTranslations("common.search"),
    getContentEntriesByKind("physicist", locale),
    getMessages() as Promise<{
      common?: { pages?: { physicists?: { nationalities?: Record<string, string> } } };
    }>,
  ]);
  const nationalityMap =
    messages.common?.pages?.physicists?.nationalities ?? {};

  const blockMap = new Map<number, ContentEntry[]>();
  for (const e of all) {
    const born = typeof e.meta.born === "string" ? e.meta.born : "";
    const c = getCentury(born);
    const list = blockMap.get(c) ?? [];
    list.push(e);
    blockMap.set(c, list);
  }

  const blocks: CenturyBlock[] = Array.from(blockMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([century, entries]) => ({
      century,
      slug: centurySlug(century),
      label: buildCenturyLabel(century, t),
      entries,
    }));

  const chipItems = blocks.map((b) => ({
    slug: b.slug,
    label: b.label,
    count: b.entries.length,
  }));

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd
        data={buildCollectionPageJsonLd({
          url: SITE.localizedUrl("/physicists", locale),
          name: "Physicists",
          description:
            "The people behind the laws — brief profiles of the physicists referenced across the site.",
          numberOfItems: PHYSICISTS.length,
        })}
      />
      <PageHero icon={UserRound}
        title={t("title")}
        intro={t("subtitle")}
        meta={t("stats", { count: all.length, centuries: blocks.length })}
      >
        <ListSearch
          targetId="physicists-list"
          label={t("searchLabel")}
          placeholder={t("searchPlaceholder")}
          clearLabel={tSearch("clearLabel")}
          emptyText={t("searchEmpty")}
        />
      </PageHero>

      {chipItems.length > 1 ? (
        <CenturyBar centuries={chipItems} label={t("centuriesNav")} />
      ) : null}

      <div id="physicists-list">
      {blocks.map((block) => (
        <section
          key={block.century}
          data-search-group
          id={`century-${block.slug}`}
          // Clears the nav, the sticky chip bar under it, and a little air.
          className={`${PAGE_SHELL} mt-2 scroll-mt-[calc(var(--nav-h)+4.5rem)] md:mt-4`}
        >
          <div className={clsx(surface.shell, "p-2 md:p-4")}>
            <header className="flex items-end justify-between gap-4 px-4 pt-7 pb-5 md:px-8 md:pt-10 md:pb-7">
              <div className="min-w-0">
                <h2 className="text-2xl leading-[1.1] tracking-tight text-[var(--color-fg-0)] md:text-3xl xl:text-4xl">
                  {block.label}
                </h2>
              </div>
              <span className="shrink-0 pb-1 ui-eyebrow text-xs tabular-nums text-[var(--color-fg-3)]">
                {block.entries.length}
              </span>
            </header>
            <div className={clsx(surface.tray, "p-2 md:p-3")}>
              <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
                {block.entries.map((e) => {
                  const born = typeof e.meta.born === "string" ? e.meta.born : "";
                  const died = typeof e.meta.died === "string" ? e.meta.died : "";
                  const nationality =
                    typeof e.meta.nationality === "string" ? e.meta.nationality : "";
                  const portrait = getPortrait(e.slug);
                  return (
                    <li
                      key={e.slug}
                      data-search={[e.title, e.subtitle ?? "", block.label, born, died, nationality, nationalityMap[nationality] ?? ""].join(" ")}
                    >
                      <Link
                        href={`/physicists/${e.slug}`}
                        className={clsx(surface.card, dict.term)}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            {portrait ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={portrait.src}
                                alt=""
                                loading="lazy"
                                style={{ objectPosition: `${portrait.focusX}% ${portrait.focusY}%` }}
                                className="size-11 shrink-0 rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] object-cover"
                              />
                            ) : (
                              <span
                                aria-hidden="true"
                                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] font-mono text-xs tracking-wider text-[var(--color-fg-2)]"
                              >
                                {initials(e.title)}
                              </span>
                            )}
                            <span className="ui-eyebrow text-xs text-[var(--color-cyan-dim)]">
                              {born}–{died} · {nationalityMap[nationality] ?? nationality}
                            </span>
                          </div>
                          <span aria-hidden="true" className={dict.arrow}>
                            →
                          </span>
                        </div>
                        <h3
                          className={clsx(
                            dict.title,
                            "mt-4 text-xl uppercase leading-[1.15] tracking-tight text-[var(--color-fg-0)] break-words md:text-2xl",
                          )}
                        >
                          {e.title}
                        </h3>
                        {e.subtitle ? (
                          <p className="mt-3 text-sm text-[var(--color-fg-1)]">{e.subtitle}</p>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      ))}
      </div>
    </main>
  );
}
