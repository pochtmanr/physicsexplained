import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { locales } from "@/i18n/config";
import { ShareButton } from "@/components/saved/share-button";
import faq from "@/components/sections/faq-section.module.css";
import surface from "@/components/sections/surface.module.css";
import { JsonLd } from "@/components/seo/jsonld";
import { ArrowLeft } from "@/components/ui/icons";
import { PLAYGROUND_PAGES, textIn } from "@/lib/content/playground-pages";
import { PLAYGROUND_LIST, getPlaygroundInfo } from "@/lib/content/playgrounds";
import { PAGE_SHELL } from "@/lib/layout";
import { pageSummaries } from "@/lib/playgrounds/ratings";
import { SITE } from "@/lib/seo/config";
import { buildBreadcrumbJsonLd, buildFaqPageJsonLd, buildSimulationJsonLd } from "@/lib/seo/jsonld";
import { mdUrl } from "@/lib/seo/hub-markdown";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import {
  Badge3D,
  LaunchButton,
  PlaygroundPicture,
  RatingMark,
  TermLinks,
  TopicLinks,
} from "../_components/playground-bits";
import { playgroundCard, playgroundCards } from "../_components/playground-data";
import styles from "../_components/playground.module.css";
import { StarRating } from "../_components/star-rating";

// The ratings in the structured data are read again every hour.
export const revalidate = 3600;

export function generateStaticParams() {
  return locales.flatMap((locale) => PLAYGROUND_LIST.map(({ slug }) => ({ locale, slug })));
}

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const page = getPlaygroundInfo(slug) && PLAYGROUND_PAGES[slug];
  if (!page) return {};
  return buildPageMetadata({
    path: `/play/${slug}`,
    locale,
    title: textIn(page.seoTitle, locale),
    description: textIn(page.seoDescription, locale),
    absoluteTitle: true,
    // The colocated opengraph-image.tsx supplies the image.
    defaultImage: false,
    // The Markdown version is in English only.
    markdownUrl: locale === "en" ? mdUrl(`/play/${slug}`) : undefined,
  });
}

/** What a playground is, how it works and what to read next, with the way into it. */
export default async function PlaygroundPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const info = getPlaygroundInfo(slug);
  const page = PLAYGROUND_PAGES[slug];
  if (!info || !page) notFound();

  const t = await getTranslations({ locale, namespace: "play" });
  const tNav = await getTranslations({ locale, namespace: "common.nav" });
  const [card, all, ratings] = await Promise.all([playgroundCard(info, locale), playgroundCards(locale), pageSummaries()]);
  // Three to go on to: the same branch first, then in the index's order.
  const others = all
    .filter((c) => c.slug !== slug)
    .sort((a, b) => Number(b.branch === card.branch) - Number(a.branch === card.branch))
    .slice(0, 3);

  const url = SITE.localizedUrl(`/play/${slug}`, locale);
  const rating = ratings[slug];
  const questions = page.faq.map((item) => ({ question: textIn(item.q, locale), answer: textIn(item.a, locale) }));

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd
        data={buildSimulationJsonLd({
          url,
          name: card.title,
          description: textIn(page.seoDescription, locale),
          locale,
          image: `${SITE.baseUrl}${card.image}`,
          datePublished: card.added,
          about: [card.branchLabel, ...card.topics.map((topic) => topic.title)],
          rating: rating && rating.average !== null ? { average: rating.average, count: rating.count } : undefined,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: SITE.name, url: SITE.localizedUrl("/", locale) },
          { name: t("indexTitle"), url: SITE.localizedUrl("/play", locale) },
          { name: card.title, url },
        ])}
      />
      <JsonLd data={buildFaqPageJsonLd(questions, locale)} />

      <div className={`${PAGE_SHELL} pt-2 md:pt-4`}>
        <nav aria-label={t("ui.breadcrumb")} className="flex min-w-0 items-center gap-3 px-1 pb-2 md:pb-3">
          <Link href="/play" aria-label={`${tNav("back")}: ${t("indexTitle")}`} className={styles.back}>
            <ArrowLeft aria-hidden="true" size={14} className="shrink-0 rtl:-scale-x-100" />
            {tNav("back")}
          </Link>
          <ol className="m-0 flex min-w-0 list-none items-center gap-1.5 p-0 text-[13px] text-[var(--color-fg-2)]">
            <li className="shrink-0">
              <Link href="/play" className={styles.crumb}>
                {t("indexTitle")}
              </Link>
            </li>
            <li aria-hidden="true" className="shrink-0 text-[var(--color-fg-4)]">
              /
            </li>
            <li aria-current="page" className="min-w-0 truncate text-[var(--color-fg-1)]">
              {card.title}
            </li>
          </ol>
        </nav>

        <section className={clsx(surface.shell, "p-2 md:p-4")}>
          <div className={clsx(surface.card, "grid gap-2 p-2 lg:grid-cols-2")}>
            <div className="order-2 flex min-w-0 flex-col px-4 py-5 md:p-8 lg:order-1">
              <p className={styles.meta}>
                {card.branchLabel}
                {card.is3D ? <Badge3D /> : null}
                <RatingMark slug={slug} withCount />
              </p>
              <h1 className="mt-3 text-page tracking-tight text-[var(--color-fg-0)] break-words">{card.title}</h1>
              <p className="mt-3 text-lead text-[var(--color-fg-1)]">{card.tagline}</p>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--color-fg-2)]">{card.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
                <LaunchButton card={card} className="max-sm:flex-1" />
                <ShareButton title={card.title} className="!size-11" />
              </div>
              <div className="mt-5">
                <StarRating slug={slug} />
              </div>
            </div>
            <Link
              href={`/play/${slug}/run`}
              aria-hidden="true"
              tabIndex={-1}
              className={clsx(styles.heroPicture, "order-1 lg:order-2")}
            >
              <PlaygroundPicture card={card} priority sizes="(min-width: 1024px) 50vw, 100vw" />
            </Link>
          </div>
        </section>

        <Section id="how" title={t("ui.howTitle")}>
          <div className={clsx(surface.card, "grid gap-x-12 gap-y-8 p-5 md:p-8 lg:grid-cols-2")}>
            {page.how.map((part) => (
              <div key={part.title.en}>
                <h3 className="text-lg text-[var(--color-fg-0)]">{textIn(part.title, locale)}</h3>
                <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-[var(--color-fg-1)]">
                  {textIn(part.text, locale)}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="controls" title={t("ui.controlsTitle")}>
          <ul className={clsx(surface.card, styles.controls)}>
            {page.controls.map((line) => (
              <li key={line.en}>{textIn(line, locale)}</li>
            ))}
          </ul>
        </Section>

        <Section id="read" title={t("ui.topicsTitle")}>
          <div className={clsx(surface.card, "p-5 md:p-8")}>
            <TopicLinks links={card.topics} />
            <h3 className={styles.popupHeading}>{t("ui.termsTitle")}</h3>
            <TermLinks links={card.terms} />
          </div>
        </Section>

        <Section id="faq" title={t("ui.faqTitle")}>
          <div className="grid gap-2 md:gap-3">
            {questions.map((item) => (
              <details key={item.question} className={clsx(surface.card, faq.item)}>
                <summary className={faq.summary}>
                  <h3 className={faq.question}>{item.question}</h3>
                  <span aria-hidden="true" className={faq.icon} />
                </summary>
                <div className={faq.answer}>
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </Section>

        <Section id="more" title={t("ui.more")}>
          <ul className={styles.grid}>
            {others.map((other) => (
              <li key={other.slug}>
                <article className={clsx(surface.card, styles.card, styles.small)}>
                  <div className={styles.thumb}>
                    <PlaygroundPicture card={other} sizes="112px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className={styles.smallTitle}>
                      <Link href={`/play/${other.slug}`} className={styles.cardLink}>
                        {other.title}
                      </Link>
                      {other.is3D ? <Badge3D /> : null}
                    </h3>
                    <p className={styles.smallLine}>{other.line}</p>
                    <p className={styles.meta}>{other.branchLabel}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </main>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`play-${id}`} className={clsx(surface.shell, "mt-2 p-2 md:mt-4 md:p-4")}>
      <h2 id={`play-${id}`} className="px-3 pb-3 pt-2 text-xl tracking-tight text-[var(--color-fg-0)] md:px-4 md:pb-4 md:text-2xl">
        {title}
      </h2>
      <div className={clsx(surface.tray, "p-2 md:p-3")}>{children}</div>
    </section>
  );
}
