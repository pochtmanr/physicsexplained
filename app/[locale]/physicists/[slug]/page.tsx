import clsx from "clsx";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { locales, type Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { getPhysicist, PHYSICISTS } from "@/lib/content/physicists";
import { getPortrait } from "@/lib/content/physicist-portraits";
import { getExhibits } from "@/lib/content/physicist-exhibits";
import { normalizeMajorWorks } from "@/lib/content/physicist-works";
import { getPhysicistTerms } from "@/lib/content/physicist-terms";
import { resolveTopics } from "@/lib/content/branches";
import { getContentEntriesBySlug, getContentEntry } from "@/lib/content/fetch";
import { TopicHeader } from "@/components/layout/topic-header";
import { ArticleLayout } from "@/components/layout/article-layout";
import { Section } from "@/components/layout/section";
import { isWidePortrait, PhysicistPortrait } from "@/components/physicists/portrait";
import { FigureFlow } from "@/components/physicists/figure-flow";
import { ExhibitTable } from "@/components/content/exhibit-table";
import { FormulaCard } from "@/components/content/formula-card";
import { SourceLinks } from "@/components/content/source-links";
import { TermCards } from "@/components/physicists/term-cards";
import { WorksTimeline } from "@/components/physicists/works-timeline";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import { AsideLinks } from "@/components/layout/aside-links";
import type { AsideLink } from "@/components/layout/aside-links";
import { makeTopicMetadata } from "@/lib/seo/topic-metadata";
import { TopicPageSeo } from "@/components/seo/topic-page-seo";

// An unknown slug must reach this page so that it answers with the 404 of
// the locale layout (navigation, the reader's language). `dynamicParams =
// false` would answer it with app/not-found.tsx: English, no navigation.
// The registry check below keeps it a 404 without a database round-trip.

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    PHYSICISTS.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  return makeTopicMetadata("physicist", slug)({ params });
}

export default async function PhysicistPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!PHYSICISTS.some((person) => person.slug === slug)) notFound();

  const entry = await getContentEntry("physicist", slug, locale);
  if (!entry) notFound();

  const t = await getTranslations("common.pages.physicists");
  const messages = (await getMessages()) as {
    common?: { pages?: { physicists?: { nationalities?: Record<string, string> } } };
  };
  const nationalityMap =
    messages.common?.pages?.physicists?.nationalities ?? {};

  const meta = entry.meta as {
    born?: string;
    died?: string;
    nationality?: string;
    contributions?: string[];
    majorWorks?: unknown;
    sameAs?: string[];
  };

  const born = meta.born ?? "";
  const died = meta.died ?? "";
  const nationality = meta.nationality ?? "";
  const contributions = meta.contributions ?? [];
  const works = normalizeMajorWorks(meta.majorWorks);
  const localizedNationality = nationalityMap[nationality] ?? nationality;

  const portrait = getPortrait(slug);
  const exhibits = getExhibits(slug);

  const bioParagraphs = entry.blocks
    .filter(
      (block): block is Extract<typeof block, { type: "paragraph" }> =>
        block.type === "paragraph",
    )
    .map((block) => (block.inlines[0] as string) ?? "");

  // Only the English rows carry the encyclopedia links.
  const sameAs =
    meta.sameAs ??
    ((await getContentEntry("physicist", slug, "en"))?.meta.sameAs as string[] | undefined) ??
    [];
  const elsewhere = [
    ...exhibits.links.map((link) => ({
      url: link.url,
      label: link.label[locale],
      publisher: link.publisher,
    })),
    ...sameAs.flatMap((url) => {
      if (url.includes("en.wikipedia.org/")) return [{ url, label: entry.title, publisher: t("wikipedia") }];
      if (url.includes("wikidata.org/")) return [{ url, label: entry.title, publisher: t("wikidata") }];
      return [];
    }),
  ];

  const relatedTopics = resolveTopics(getPhysicist(slug)?.relatedTopics ?? []);

  const termSlugs = getPhysicistTerms(slug);
  const figureTerms = exhibits.figures.flatMap((figure) => (figure.term ? [figure.term] : []));
  const termEntries = await getContentEntriesBySlug(
    "glossary",
    [...new Set([...termSlugs, ...figureTerms])],
    locale,
  );
  const terms = termEntries.filter((term) => termSlugs.includes(term.slug));
  const termLinks = new Map(
    termEntries.map((term) => [term.slug, t("termLink", { term: term.title })]),
  );

  const asideLinks: AsideLink[] = [
    ...relatedTopics.map(({ branch, topic, href }) => ({
      type: "topic" as const,
      label: topic.title,
      sublabel: branch.title,
      href,
    })),
    ...terms.map((term) => ({
      type: "term" as const,
      label: term.title,
      href: `/dictionary/${term.slug}`,
    })),
  ];

  const besideBiography = exhibits.figures.filter((f) => f.beside === "biography");
  const besideFormulas = exhibits.figures.filter((f) => f.beside === "formulas");
  const { table } = exhibits;

  let section = 0;

  return (
    <ArticleLayout evenWidth aside={asideLinks.length > 0 ? <AsideLinks links={asideLinks} /> : undefined}>
      <TopicPageSeo kind="physicist" slug={slug} />
      <TopicHeader
        eyebrow={`§ ${t("eyebrowSingular")} · ${born}–${died} · ${localizedNationality.toUpperCase()}`}
        title={entry.title}
        subtitle={entry.subtitle ?? ""}
        media={<PhysicistPortrait portrait={portrait} name={entry.title} locale={locale} />}
        wideMedia={isWidePortrait(portrait)}
      />
      {entry.localeFallback ? (
        <p className="mt-2 font-mono text-xs opacity-60">
          Translation pending. Showing English.
        </p>
      ) : null}

      <Section index={++section} title={t("sectionBiography")}>
        <FigureFlow
          locale={locale}
          termLinks={termLinks}
          figures={besideBiography}
          blocks={bioParagraphs.map((text) => <p key={text}>{text}</p>)}
        />
      </Section>

      {exhibits.formulas.length > 0 && (
        <Section index={++section} title={t("sectionFormulas")}>
          <FigureFlow
            locale={locale}
            termLinks={termLinks}
            figures={besideFormulas}
            blocks={exhibits.formulas.map((formula) => (
              <FormulaCard
                key={formula.tex}
                formula={formula}
                locale={locale}
                topicLabel={(topic) => t("topicLink", { topic })}
                className="not-prose my-3"
              />
            ))}
          />
        </Section>
      )}

      {table && (
        <Section index={++section} title={table.title[locale]}>
          {table.intro ? <p>{table.intro[locale]}</p> : null}
          <ExhibitTable table={table} locale={locale} />
        </Section>
      )}

      {contributions.length > 0 && (
        <Section index={++section} title={t("sectionContributions")}>
          <ul>
            {contributions.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </Section>
      )}

      {terms.length > 0 && (
        <Section index={++section} title={t("sectionTerms")}>
          <TermCards terms={terms} />
        </Section>
      )}

      {works.length > 0 && (
        <Section index={++section} title={t("sectionMajorWorks")}>
          <WorksTimeline works={works} />
        </Section>
      )}

      {relatedTopics.length > 0 && (
        <Section index={++section} title={t("sectionRelatedTopics")}>
          <div className={clsx(surface.tray, "not-prose grid grid-cols-1 gap-2 p-2 md:grid-cols-2 md:p-3")}>
            {relatedTopics.map(({ branch, topic, href }) => (
              <Link
                key={href}
                href={href}
                className={clsx(surface.card, "group flex items-center justify-between gap-4 p-5 md:p-6")}
              >
                <div>
                  <div className="ui-eyebrow text-xs text-[var(--color-cyan-dim)]">
                    {branch.title}
                  </div>
                  <div className="mt-2 text-lg uppercase tracking-tight text-[var(--color-fg-0)]">
                    {topic.title}
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-base leading-none text-[var(--color-fg-2)] transition-[transform,color,border-color] duration-[240ms] ease-out group-hover:-rotate-45 group-hover:border-[var(--color-cyan)] group-hover:text-[var(--color-cyan)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:rotate-45"
                >
                  <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {elsewhere.length > 0 && (
        <Section index={++section} title={t("sectionElsewhere")}>
          <SourceLinks links={elsewhere} />
        </Section>
      )}

      <div>
        <Link
          href="/physicists"
          className={buttonVariants({ variant: "ghost", size: "sm", className: "nav-link" })}
        >
          <ArrowLeft aria-hidden="true" size={14} className="shrink-0 rtl:-scale-x-100" />
          <span>{t("backLink")}</span>
        </Link>
      </div>
    </ArticleLayout>
  );
}
