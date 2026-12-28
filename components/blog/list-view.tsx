import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PAGE_SHELL } from "@/lib/layout";
import { PageHero } from "@/components/layout/page-hero";
import { ChipBar, chipClass, chipCountClass } from "@/components/layout/chip-bar";
import { Pagination } from "@/components/ui/pagination";
import { Newspaper, type AppIcon } from "@/components/ui/icons";
import { branchIcon } from "@/components/ui/branch-icons";
import surface from "@/components/sections/surface.module.css";
import { getLiveBranches } from "@/lib/content/branches";
import { blogPath, tagLabel } from "@/lib/blog/paths";
import { getBlogIndex } from "@/lib/blog/queries";
import { countBy } from "@/lib/blog/related";
import { BLOG_CATEGORIES, type BlogCard, type BlogCategory } from "@/lib/blog/types";
import { branchName, postCardLabels } from "./labels";
import { PostCard } from "./post-card";

interface Props {
  locale: string;
  title: string;
  intro: string;
  icon?: AppIcon;
  /** The chip to mark: a category, "all" on the main list, nothing elsewhere. */
  active?: BlogCategory | "all";
  /** Shown large above the list, and left out of it. */
  lead?: BlogCard | null;
  cards: BlogCard[];
  /** Total posts that match, for the line under the intro. */
  total: number;
  listTitle: string;
  pagination?: { page: number; pages: number };
  /** Between the hero and the list, e.g. an author's card. */
  children?: ReactNode;
}

/**
 * Every list of posts: the main page, a page of it, a category, a branch, a
 * tag, an author. The hero, the category chips, an optional lead story, the
 * cards, then the ways to narrow down: branches and tags.
 */
export async function BlogListView({
  locale,
  title,
  intro,
  icon = Newspaper,
  active,
  lead,
  cards,
  total,
  listTitle,
  pagination,
  children,
}: Props) {
  const [t, labels, index] = await Promise.all([
    getTranslations({ locale, namespace: "blog" }),
    postCardLabels(locale),
    getBlogIndex(),
  ]);
  const perCategory = new Map(countBy(index, "category").map((c) => [c.value, c.count]));
  const perBranch = new Map(countBy(index, "branch").map((c) => [c.value, c.count]));
  const tags = countBy(index, "tags").slice(0, 24);
  const posts = perCategory.size === 0 ? 0 : [...perCategory.values()].reduce((a, b) => a + b, 0);

  const branches = await Promise.all(
    getLiveBranches()
      .filter((b) => perBranch.has(b.slug))
      .map(async (b) => ({ slug: b.slug, name: (await branchName(b.slug, locale)) ?? b.title })),
  );

  const list = lead ? cards.filter((card) => card.id !== lead.id) : cards;

  return (
    <main className="pb-6 md:pb-10">
      <PageHero icon={icon} title={title} intro={intro} meta={t("stats", { count: total })} />

      {posts > 0 ? (
        <ChipBar label={t("categoriesNav")}>
          <Link href={blogPath.page(1)} className={chipClass(active === "all", { solid: true })} aria-current={active === "all" ? "page" : undefined}>
            {t("all")}
            <span className={chipCountClass(active === "all", { solid: true })}>{posts}</span>
          </Link>
          {BLOG_CATEGORIES.filter((c) => perCategory.has(c)).map((category) => {
            const on = active === category;
            return (
              <Link
                key={category}
                href={blogPath.category(category)}
                className={chipClass(on, { solid: true })}
                aria-current={on ? "page" : undefined}
              >
                {labels.category[category]}
                <span className={chipCountClass(on, { solid: true })}>{perCategory.get(category)}</span>
              </Link>
            );
          })}
        </ChipBar>
      ) : null}

      {children}

      {lead ? (
        <section aria-label={t("lead")} className={`${PAGE_SHELL} mt-2 md:mt-4`}>
          <div className={clsx(surface.shell, "p-2 md:p-4")}>
            <PostCard card={lead} locale={locale} labels={labels} lead heading="h2" eager />
          </div>
        </section>
      ) : null}

      <section aria-labelledby="blog-list-title" className={`${PAGE_SHELL} mt-2 md:mt-4`}>
        <div className={clsx(surface.shell, "p-2 md:p-4")}>
          <h2
            id="blog-list-title"
            className="px-4 pt-7 pb-5 text-2xl leading-[1.1] tracking-tight text-[var(--color-fg-0)] md:px-8 md:pt-10 md:pb-7 md:text-3xl"
          >
            {listTitle}
          </h2>
          <div className={clsx(surface.tray, "p-2 md:p-3")}>
            {list.length > 0 ? (
              <ol className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 xl:grid-cols-3">
                {list.map((card, i) => (
                  <li key={card.id}>
                    <PostCard card={card} locale={locale} labels={labels} eager={!lead && i === 0} />
                  </li>
                ))}
              </ol>
            ) : (
              <p className="px-4 py-10 text-center text-[var(--color-fg-2)] md:py-16">
                {posts === 0 ? t("empty") : lead ? null : t("emptyList")}
              </p>
            )}
          </div>
          {pagination ? (
            <Pagination
              page={pagination.page}
              pages={pagination.pages}
              href={blogPath.page}
              labels={{
                nav: t("pagination.nav"),
                previous: t("pagination.previous"),
                next: t("pagination.next"),
                page: (page) => t("pagination.page", { page }),
                status: t("pagination.status", { page: pagination.page, pages: pagination.pages }),
              }}
            />
          ) : null}
        </div>
      </section>

      {branches.length > 0 || tags.length > 0 ? (
        <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
          <div className={clsx(surface.shell, "grid gap-6 px-6 py-7 md:grid-cols-2 md:px-10 md:py-10")}>
            {branches.length > 0 ? (
              <nav aria-labelledby="blog-branches-title">
                <h2 id="blog-branches-title" className="ui-eyebrow text-xs text-[var(--color-fg-3)]">
                  {t("byBranch")}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {branches.map(({ slug, name }) => {
                    const Icon = branchIcon(slug);
                    return (
                      <li key={slug}>
                        <Link
                          href={blogPath.branch(slug)}
                          style={{ "--chip": "var(--color-cyan)" } as CSSProperties}
                          className={chipClass(false, { solid: true })}
                        >
                          {Icon ? <Icon size={14} aria-hidden="true" className="shrink-0 text-[var(--color-cyan)]" /> : null}
                          {name}
                          <span className={chipCountClass(false, { solid: true })}>{perBranch.get(slug)}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ) : null}
            {tags.length > 0 ? (
              <nav aria-labelledby="blog-tags-title">
                <h2 id="blog-tags-title" className="ui-eyebrow text-xs text-[var(--color-fg-3)]">
                  {t("tags")}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tags.map(({ value, count }) => (
                    <li key={value}>
                      <Link href={blogPath.tag(value)} className={chipClass(false, { solid: true })}>
                        {tagLabel(value)}
                        <span className={chipCountClass(false, { solid: true })}>{count}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        </section>
      ) : null}
    </main>
  );
}
