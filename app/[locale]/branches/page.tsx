import clsx from "clsx";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { BRANCHES } from "@/lib/content/branches";
import { buildNavTree, type NavBranch } from "@/lib/nav/tree";
import { PAGE_SHELL } from "@/lib/layout";
import { PageHero } from "@/components/layout/page-hero";
import { BranchCard } from "@/components/sections/branch-card";
import { isBranchFigureKind } from "@/components/sections/branch-figures/points";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { buildCollectionPageJsonLd } from "@/lib/seo/jsonld";
import { toTitleCase } from "@/lib/seo/title";
import { JsonLd } from "@/components/seo/jsonld";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const [tNav, tPage] = await Promise.all([
    getTranslations({ locale, namespace: "common.nav" }),
    getTranslations({ locale, namespace: "common.pages.branches" }),
  ]);
  return buildPageMetadata({
    path: "/branches",
    locale,
    title: tNav("branches"),
    description: tPage("intro"),
  });
}

type BranchItems = Record<
  string,
  { title?: string; subtitle?: string } | undefined
>;

/** One live branch: its heading, then each module's topics as small link tiles. */
async function BranchCatalogue({ branch }: { branch: NavBranch }) {
  const tNav = await getTranslations("common.nav");
  const tPage = await getTranslations("common.pages.branches");

  return (
    <section
      id={`branch-${branch.slug}`}
      aria-labelledby={`branch-${branch.slug}-title`}
      className={`${PAGE_SHELL} mt-2 scroll-mt-[calc(var(--nav-h)+0.5rem)] md:mt-4`}
    >
      <div className={clsx(surface.shell, "p-2 md:p-4")}>
        <header className="flex flex-col gap-5 px-4 pt-7 pb-5 md:flex-row md:items-end md:justify-between md:gap-10 md:px-8 md:pt-10 md:pb-7">
          <div className="min-w-0">
            <div className={SECTION_TAG}>
              {tPage("catalogueTag", { eyebrow: branch.eyebrow })}
            </div>
            <h2
              id={`branch-${branch.slug}-title`}
              className="mt-4 text-2xl uppercase leading-[1.1] tracking-tight text-[var(--color-fg-0)] md:text-3xl xl:text-4xl"
            >
              {branch.title}
            </h2>
          </div>
          <Link
            href={branch.href}
            className="nav-link shrink-0 font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)] underline-offset-4 hover:text-[var(--color-cyan)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
          >
            {tNav("allOfBranch", { branch: branch.title })}{" "}
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
              →
            </span>
          </Link>
        </header>

        <div className="flex flex-col gap-2 md:gap-3">
          {branch.modules.map((mod) => (
            <div key={mod.slug} className={clsx(surface.tray, "p-2 md:p-3")}>
              <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-2 pt-2 pb-3 font-mono text-xs uppercase tracking-wider md:px-3">
                <span className="text-[var(--color-fg-3)] tabular-nums">
                  {String(mod.index).padStart(2, "0")}
                </span>
                {mod.href ? (
                  <Link
                    href={mod.href}
                    className="text-[var(--color-fg-1)] hover:text-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
                  >
                    {mod.title}
                  </Link>
                ) : (
                  <span className="text-[var(--color-fg-1)]">{mod.title}</span>
                )}
                <span className="text-[var(--color-fg-3)]">
                  {tPage("moduleTopics", { count: mod.topics.length })}
                </span>
              </h3>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {mod.topics.map((topic) => {
                  const inner = (
                    <>
                      <span className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider">
                        <span className="text-[var(--color-cyan-dim)] tabular-nums">
                          {topic.fig === null ? "·" : String(topic.fig).padStart(2, "0")}
                        </span>
                        <span className="text-[var(--color-fg-3)]">
                          {topic.live
                            ? tNav("minutes", { count: topic.minutes })
                            : tPage("topicSoon")}
                        </span>
                      </span>
                      <span
                        className={clsx(
                          "mt-2 block text-sm leading-snug",
                          topic.live
                            ? "text-[var(--color-fg-0)] transition-colors duration-[240ms] group-hover:text-[var(--color-cyan)] group-focus-visible:text-[var(--color-cyan)] motion-reduce:transition-none"
                            : "text-[var(--color-fg-3)]",
                        )}
                      >
                        {topic.title}
                      </span>
                    </>
                  );
                  return (
                    <li key={topic.slug}>
                      {topic.live ? (
                        <Link
                          href={topic.href}
                          className={clsx(surface.card, "group block h-full px-4 py-3")}
                        >
                          {inner}
                        </Link>
                      ) : (
                        <div className={clsx(surface.card, "h-full px-4 py-3 opacity-60")}>
                          {inner}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function BranchesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tBranches = await getTranslations("home.branches");
  const tTopics = await getTranslations("home.topics");
  const tPage = await getTranslations("common.pages.branches");

  const items = tBranches.raw("items") as BranchItems;
  const tree = buildNavTree(BRANCHES, {
    branches: items,
    modules: tTopics.raw("modules") as Record<string, string | undefined>,
    topics: tTopics.raw("items") as Record<string, { title?: string } | undefined>,
  });

  const liveBranches = BRANCHES.filter((b) => b.status === "live");
  const liveTree = tree.filter((b) => b.live && b.modules.length > 0);
  const topicCount = liveBranches.reduce((sum, b) => sum + b.topics.length, 0);

  const jsonLd = buildCollectionPageJsonLd({
    url: SITE.localizedUrl("/branches", locale),
    name: tPage("title"),
    description: tPage("intro"),
    items: liveBranches.map((b) => ({
      name: toTitleCase(items[b.slug]?.title ?? b.title),
      url: SITE.localizedUrl(`/${b.slug}`, locale),
    })),
  });

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow={tPage("eyebrow")}
        title={tPage("title")}
        titleClassName="uppercase"
        intro={tPage("intro")}
        meta={tPage("stats", {
          live: liveBranches.length,
          soon: BRANCHES.length - liveBranches.length,
          topics: topicCount,
        })}
      >
        {/* Same cards and columns as the home page's branches section. */}
        <div className={clsx(surface.tray, "mt-2 p-2 md:mt-4 md:p-3")}>
          <div className="grid grid-cols-1 gap-2 md:gap-3 lg:grid-cols-2 2xl:grid-cols-3">
            {BRANCHES.map((branch) => {
              const isLive = branch.status === "live";
              const item = items[branch.slug];
              return (
                <BranchCard
                  key={branch.slug}
                  href={`/${branch.slug}`}
                  eyebrow={branch.eyebrow}
                  chip={
                    isLive
                      ? tBranches("topicsCount", { count: branch.topics.length })
                      : tBranches("comingSoon")
                  }
                  title={item?.title ?? branch.title}
                  body={item?.subtitle ?? branch.subtitle}
                  tone={isLive ? "ask" : "play"}
                  figure={isBranchFigureKind(branch.slug) ? branch.slug : undefined}
                />
              );
            })}
          </div>
        </div>
      </PageHero>

      {liveTree.map((branch) => (
        <BranchCatalogue key={branch.slug} branch={branch} />
      ))}
    </main>
  );
}
