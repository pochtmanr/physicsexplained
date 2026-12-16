import clsx from "clsx";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { BRANCHES, getBranch } from "@/lib/content/branches";
import { makeBranchMetadata } from "@/lib/seo/topic-metadata";
import { BranchHero } from "@/components/layout/branch-hero";
import { BranchFigure } from "@/components/sections/branch-figures/branch-figure";
import { isBranchFigureKind } from "@/components/sections/branch-figures/points";
import { ModuleChips } from "@/components/layout/module-chips";
import { TopicCard } from "@/components/layout/topic-card";
import { RequestTopicButton } from "@/components/demand/request-topic-button";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { PAGE_SHELL } from "@/lib/layout";
import { SITE } from "@/lib/seo/config";
import { toTitleCase } from "@/lib/seo/title";
import { buildCollectionPageJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";
import type { Topic } from "@/lib/content/types";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    BRANCHES.map((b) => ({ locale, branch: b.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; branch: string }>;
}) {
  const { branch, locale } = await params;
  return makeBranchMetadata(branch)({ params: Promise.resolve({ locale }) });
}

/** Topic cards in a tray: one column on phones, two from md, three from lg. */
function TopicTray({ branchSlug, topics }: { branchSlug: string; topics: readonly Topic[] }) {
  return (
    <div className={clsx(surface.tray, "p-2 md:p-3")}>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
        {topics.map((t) => (
          <TopicCard key={t.slug} branchSlug={branchSlug} topic={t} />
        ))}
      </div>
    </div>
  );
}

export default async function BranchPage({
  params,
}: {
  params: Promise<{ locale: string; branch: string }>;
}) {
  const { locale, branch: slug } = await params;
  setRequestLocale(locale);
  const branch = getBranch(slug);
  if (!branch) notFound();

  if (branch.status !== "live") {
    const tBranches = await getTranslations("home.branches");
    return (
      <main className="pb-6 md:pb-10">
        <BranchHero branch={branch} />
        {/* Empty state: the branch's dot figure, moving, over a short line. */}
        <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
          <div className={clsx(surface.shell, "p-2 md:p-4")}>
            <div className={clsx(surface.card, "flex flex-col items-center px-4 py-10 text-center md:py-14")}>
              {isBranchFigureKind(branch.slug) ? (
                <div
                  aria-hidden="true"
                  className={clsx(surface.well, "relative size-44 overflow-hidden md:size-56")}
                >
                  <div className="absolute inset-3">
                    <BranchFigure
                      kind={branch.slug}
                      className="h-full w-full text-[var(--color-magenta)]"
                    />
                  </div>
                </div>
              ) : null}
              <h2 className="mt-6 text-section tracking-tight text-[var(--color-fg-0)]">
                {tBranches("emptyTitle")}
              </h2>
              <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-[var(--color-fg-2)]">
                {tBranches("emptyText")}
              </p>
              <RequestTopicButton target={`/${branch.slug}`} className="mt-6 self-center" />
            </div>
          </div>
        </section>
      </main>
    );
  }

  const collectionJsonLd = buildCollectionPageJsonLd({
    url: SITE.localizedUrl(`/${branch.slug}`, locale),
    name: toTitleCase(branch.title),
    description: branch.description,
    items: branch.topics
      .filter((t) => t.status === "live")
      .map((t) => ({
        name: toTitleCase(t.title),
        url: SITE.buildUrl(`/${branch.slug}/${t.slug}`),
      })),
  });

  const tTopics = await getTranslations("home.topics");
  const moduleItems = tTopics.raw("modules") as Record<string, string>;

  const populatedModules = branch.modules
    .map((mod) => ({
      mod,
      topics: branch.topics.filter(
        (t) => t.module === mod.slug && t.status !== "coming-soon",
      ),
    }))
    .filter(({ topics }) => topics.length > 0);

  // Branches without a module structure (or with empty modules) get one
  // shell holding a single tray of every topic.
  if (populatedModules.length === 0) {
    return (
      <main className="pb-6 md:pb-10">
        <JsonLd data={collectionJsonLd} />
        <BranchHero branch={branch} />
        <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
          <div className={clsx(surface.shell, "p-2 md:p-4")}>
            <TopicTray branchSlug={branch.slug} topics={branch.topics} />
          </div>
        </section>
      </main>
    );
  }

  const chipModules = populatedModules.map(({ mod }) => ({
    slug: mod.slug,
    index: mod.index,
    title: moduleItems[mod.slug] ?? mod.title.toUpperCase(),
  }));

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd data={collectionJsonLd} />
      <BranchHero branch={branch} />
      <ModuleChips modules={chipModules} />
      {populatedModules.map(({ mod, topics: moduleTops }) => {
        const moduleTitle = moduleItems[mod.slug] ?? mod.title.toUpperCase();
        return (
          <section
            key={mod.slug}
            id={`module-${mod.slug}`}
            // Clears the nav, the sticky chip bar under it, and a little air.
            className={`${PAGE_SHELL} mt-2 scroll-mt-[calc(var(--nav-h)+4.5rem)] md:mt-4`}
          >
            <div className={clsx(surface.shell, "p-2 md:p-4")}>
              <header className="px-4 pt-7 pb-5 md:px-8 md:pt-10 md:pb-7">
                <div className={SECTION_TAG}>{String(mod.index).padStart(2, "0")}</div>
                {/* SECTION_TITLE's colour and rhythm, one step smaller. */}
                <h2 className="mt-4 text-2xl uppercase leading-[1.1] tracking-tight text-[var(--color-fg-0)] md:text-3xl xl:text-4xl">
                  {moduleTitle}
                </h2>
              </header>
              <TopicTray branchSlug={branch.slug} topics={moduleTops} />
            </div>
          </section>
        );
      })}
    </main>
  );
}
