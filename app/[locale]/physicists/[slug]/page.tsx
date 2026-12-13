import clsx from "clsx";
import katex from "katex";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { locales, type Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { getPhysicist, PHYSICISTS } from "@/lib/content/physicists";
import { getPortrait } from "@/lib/content/physicist-portraits";
import { cellText, getExhibits, type ExhibitFormula } from "@/lib/content/physicist-exhibits";
import { normalizeMajorWorks } from "@/lib/content/physicist-works";
import { getPhysicistTerms } from "@/lib/content/physicist-terms";
import { getBranch, getTopic } from "@/lib/content/branches";
import { getContentEntriesBySlug, getContentEntry } from "@/lib/content/fetch";
import { TopicHeader } from "@/components/layout/topic-header";
import { ArticleLayout } from "@/components/layout/article-layout";
import { Section } from "@/components/layout/section";
import { isWidePortrait, PhysicistPortrait } from "@/components/physicists/portrait";
import { FigureFlow } from "@/components/physicists/figure-flow";
import { TermCards } from "@/components/physicists/term-cards";
import { WorksTimeline } from "@/components/physicists/works-timeline";
import { buttonVariants } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { AsideLinks } from "@/components/layout/aside-links";
import type { AsideLink } from "@/components/layout/aside-links";
import type { TopicRef } from "@/lib/content/types";
import { makeTopicMetadata } from "@/lib/seo/topic-metadata";
import { TopicPageSeo } from "@/components/seo/topic-page-seo";

// Every valid slug is in the registry below, so an unknown one is a 404
// without a database round-trip.
export const dynamicParams = false;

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

/** The topics a list of refs points at, skipping any that do not exist. */
function resolveTopics(refs: readonly TopicRef[]) {
  return refs.flatMap((ref) => {
    const branch = getBranch(ref.branchSlug);
    const topic = getTopic(ref.branchSlug, ref.topicSlug);
    return branch && topic
      ? [{ branch, topic, href: `/${branch.slug}/${topic.slug}` }]
      : [];
  });
}

function FormulaCard({
  formula,
  locale,
  topicLabel,
  className,
  order,
}: {
  formula: ExhibitFormula;
  locale: Locale;
  topicLabel: (topic: string) => string;
  className: string;
  order: number;
}) {
  const html = katex.renderToString(formula.tex, { throwOnError: true, displayMode: true });
  const topic = formula.topic ? resolveTopics([formula.topic])[0] : undefined;
  return (
    <div className={clsx(surface.card, className, "px-4 py-4 md:px-5")} style={{ order }}>
      <div
        dir="ltr"
        className="overflow-x-auto [scrollbar-width:thin] [&_.katex-display]:my-2"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <p className="mt-2 mb-0 text-[var(--color-fg-1)]">{formula.text[locale]}</p>
      {topic ? (
        <p className="mt-2 mb-0 text-sm">
          <Link
            href={topic.href}
            className="text-[var(--color-cyan-dim)] underline underline-offset-[3px] transition-colors hover:text-[var(--color-cyan)] motion-reduce:transition-none"
          >
            {topicLabel(topic.topic.title)}
          </Link>
        </p>
      ) : null}
    </div>
  );
}

export default async function PhysicistPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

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
    <ArticleLayout aside={asideLinks.length > 0 ? <AsideLinks links={asideLinks} /> : undefined}>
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
          blocks={bioParagraphs.map((text) => function Paragraph(className, style) {
            return <p className={className} style={style}>{text}</p>;
          })}
        />
      </Section>

      {exhibits.formulas.length > 0 && (
        <Section index={++section} title={t("sectionFormulas")}>
          <FigureFlow
            locale={locale}
            termLinks={termLinks}
            figures={besideFormulas}
            blocks={exhibits.formulas.map((formula) => function Formula(className, { order }) {
              return (
                <FormulaCard
                  formula={formula}
                  locale={locale}
                  topicLabel={(topic) => t("topicLink", { topic })}
                  className={className}
                  order={order}
                />
              );
            })}
          />
        </Section>
      )}

      {table && (
        <Section index={++section} title={table.title[locale]}>
          {table.intro ? <p>{table.intro[locale]}</p> : null}
          <div className="not-prose mt-5 max-w-[60rem] overflow-x-auto rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] px-2 py-1.5 [scrollbar-width:thin]">
            <table>
              <thead>
                <tr>
                  {table.header.map((cell, i) => (
                    <th key={i} scope="col">{cell[locale]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}><bdi>{cellText(cell, locale)}</bdi></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
                  <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
                    {branch.title}
                  </div>
                  <div className="mt-2 text-lg uppercase tracking-tight text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)]">
                    {topic.title}
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-base leading-none text-[var(--color-fg-2)] transition-[transform,color,border-color] duration-[240ms] ease-out group-hover:-rotate-45 group-hover:border-[var(--color-cyan)] group-hover:text-[var(--color-cyan)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:rotate-45"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {elsewhere.length > 0 && (
        <Section index={++section} title={t("sectionElsewhere")}>
          <ul className="not-prose max-w-[72ch] divide-y divide-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]">
            {elsewhere.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-link group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-3"
                >
                  <span className="text-[var(--color-fg-0)] underline decoration-[var(--color-fg-4)] underline-offset-[3px] transition-colors group-hover:text-[var(--color-cyan)] group-hover:decoration-[var(--color-cyan)] motion-reduce:transition-none">
                    <bdi>{link.label}</bdi>
                  </span>
                  <span className="text-sm text-[var(--color-fg-3)]">
                    <bdi>{link.publisher}</bdi>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <div>
        <Link
          href="/physicists"
          className={buttonVariants({ variant: "ghost", size: "sm", className: "nav-link" })}
        >
          {t("backLink")}
        </Link>
      </div>
    </ArticleLayout>
  );
}
