import clsx from "clsx";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { PHYSICISTS } from "@/lib/content/physicists";
import { getBranch, getTopic } from "@/lib/content/branches";
import { getContentEntry } from "@/lib/content/fetch";
import { TopicHeader } from "@/components/layout/topic-header";
import { ArticleLayout } from "@/components/layout/article-layout";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { AsideLinks } from "@/components/layout/aside-links";
import type { AsideLink } from "@/components/layout/aside-links";
import type { MajorWork, TopicRef } from "@/lib/content/types";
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

export default async function PhysicistPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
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
    image?: string | null;
    contributions?: string[];
    majorWorks?: MajorWork[];
    relatedTopics?: TopicRef[];
  };

  const born = meta.born ?? "";
  const died = meta.died ?? "";
  const nationality = meta.nationality ?? "";
  const image = meta.image ?? null;
  const contributions = meta.contributions ?? [];
  const majorWorks = meta.majorWorks ?? [];
  const relatedTopicRefs = meta.relatedTopics ?? [];

  const localizedNationality = nationalityMap[nationality] ?? nationality;

  const bioParagraphs = entry.blocks
    .filter(
      (block): block is Extract<typeof block, { type: "paragraph" }> =>
        block.type === "paragraph",
    )
    .map((block) => (block.inlines[0] as string) ?? "");

  const relatedTopics = relatedTopicRefs
    .map((ref) => {
      const branch = getBranch(ref.branchSlug);
      const topic = getTopic(ref.branchSlug, ref.topicSlug);
      if (!branch || !topic) return null;
      return { branch, topic };
    })
    .filter((x): x is { branch: NonNullable<ReturnType<typeof getBranch>>; topic: NonNullable<ReturnType<typeof getTopic>> } => x !== null);

  const asideLinks: AsideLink[] = relatedTopics.map(({ branch, topic }) => ({
    type: "topic" as const,
    label: topic.title,
    sublabel: branch.title,
    href: `/${branch.slug}/${topic.slug}`,
  }));

  return (
    <ArticleLayout aside={asideLinks.length > 0 ? <AsideLinks links={asideLinks} /> : undefined}>
      <TopicPageSeo kind="physicist" slug={slug} />
      <TopicHeader
        eyebrow={`§ ${t("eyebrowSingular")} · ${born}–${died} · ${localizedNationality.toUpperCase()}`}
        title={entry.title}
        subtitle={entry.subtitle ?? ""}
      />
      {entry.localeFallback ? (
        <p className="mt-2 font-mono text-xs opacity-60">
          Translation pending. Showing English.
        </p>
      ) : null}

      {image && (
        <div className={clsx(surface.card, "mb-12 overflow-hidden p-1.5 md:mb-16")}>
          <img
            src={image}
            alt={t("portraitAlt", { name: entry.title })}
            className="max-h-[440px] w-full rounded-[calc(var(--radius-tile)-4px)] object-cover"
          />
        </div>
      )}

      <Section index={1} title={t("sectionBiography")}>
        {bioParagraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </Section>

      <Section index={2} title={t("sectionContributions")}>
        <ol className={clsx(surface.tray, "grid grid-cols-1 gap-2 p-2 md:p-3")}>
          {contributions.map((c, i) => (
            <li
              key={i}
              className={clsx(surface.card, "flex gap-4 px-4 py-3.5 text-[var(--color-fg-1)] md:px-5 md:py-4")}
            >
              <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)] tabular-nums pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{c}</span>
            </li>
          ))}
        </ol>
      </Section>

      {majorWorks.length > 0 && (
        <Section index={3} title={t("sectionMajorWorks")}>
          <div className={clsx(surface.tray, "grid grid-cols-1 gap-2 p-2 md:p-3")}>
            {majorWorks.map((work, i) => (
              <div
                key={i}
                className={clsx(surface.card, "px-4 py-4 md:px-5 md:py-5")}
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)] tabular-nums">
                    {work.year}
                  </span>
                  <span className="text-lg font-semibold italic text-[var(--color-fg-0)]">
                    {work.title}
                  </span>
                </div>
                <p className="mt-2 max-w-[72ch] text-[var(--color-fg-1)]">
                  {work.description}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {relatedTopics.length > 0 && (
        <Section index={majorWorks.length > 0 ? 4 : 3} title={t("sectionRelatedTopics")}>
          <div className={clsx(surface.tray, "grid grid-cols-1 gap-2 p-2 md:grid-cols-2 md:p-3")}>
            {relatedTopics.map(({ branch, topic }) => (
              <Link
                key={`${branch.slug}/${topic.slug}`}
                href={`/${branch.slug}/${topic.slug}`}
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
