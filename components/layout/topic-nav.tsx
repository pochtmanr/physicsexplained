"use client";

import { useMemo } from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { BRANCHES } from "@/lib/content/branches";
import { topicPager } from "@/lib/nav/pager";
import { buildNavTree, type NavLabels, type NavLocation } from "@/lib/nav/tree";
import { toTitleCase } from "@/lib/seo/title";
import styles from "./topic-nav.module.css";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";

/**
 * The foot of an article, as in the iOS app: where Next leads, on one line,
 * over one row of Previous, the module's topics as round numbers, and Next.
 *
 * The numbers count the live topics of the article's module and each opens
 * its topic; a long module shows a window of five round the current one.
 * Previous and Next walk every live topic in the menu's order, so at the end
 * of a module Next opens the first topic of the one after.
 */
export function TopicNav() {
  const pathname = usePathname();
  const tMeta = useTranslations("home.topics.meta");
  const tBranches = useTranslations("home.branches");
  const tTopics = useTranslations("home.topics");

  const tree = useMemo(
    () =>
      buildNavTree(BRANCHES, {
        branches: tBranches.raw("items") as NavLabels["branches"],
        modules: tTopics.raw("modules") as NavLabels["modules"],
        topics: tTopics.raw("items") as NavLabels["topics"],
      }),
    [tBranches, tTopics],
  );

  const [branchSlug, topicSlug] = (pathname ?? "").split("/").filter(Boolean);
  const pager = useMemo(
    () => (branchSlug && topicSlug ? topicPager(tree, branchSlug, topicSlug) : null),
    [tree, branchSlug, topicSlug],
  );

  if (!pager || (!pager.prev && !pager.next)) return null;
  const { prev, next, pages } = pager;
  const title = (to: NavLocation) => toTitleCase(to.topic.title);

  return (
    <nav aria-label={tMeta("pagerLabel")} data-article-foot="" className={styles.pager}>
      {next ? (
        <p className={styles.caption} aria-hidden="true">
          {tMeta("nextCaption", { title: title(next) })}
        </p>
      ) : null}
      <div className={styles.row}>
        {prev ? (
          <Link
            href={prev.topic.href}
            rel="prev"
            aria-label={`${tMeta("previous")}: ${title(prev)}`}
            title={title(prev)}
            className={clsx(styles.step, styles.prev)}
          >
            <ArrowLeft aria-hidden="true" size={16} />
          </Link>
        ) : (
          <span aria-hidden="true" className={styles.gap} />
        )}

        {pages.length > 1 ? (
          <ol className={styles.pages}>
            {pages.map((page) => (
              <li key={page.topic.slug}>
                {page.current ? (
                  <span
                    aria-current="page"
                    aria-label={`${page.number}: ${toTitleCase(page.topic.title)}`}
                    className={clsx(styles.page, styles.current)}
                  >
                    {page.number}
                  </span>
                ) : (
                  <Link
                    href={page.topic.href}
                    aria-label={`${page.number}: ${toTitleCase(page.topic.title)}`}
                    title={toTitleCase(page.topic.title)}
                    className={styles.page}
                  >
                    {page.number}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        ) : null}

        {next ? (
          <Link
            href={next.topic.href}
            rel="next"
            aria-label={`${tMeta("next")}: ${title(next)}`}
            title={title(next)}
            className={clsx(styles.step, styles.next)}
          >
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        ) : (
          <span aria-hidden="true" className={styles.gap} />
        )}
      </div>
    </nav>
  );
}
