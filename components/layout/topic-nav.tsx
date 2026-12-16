"use client";

import clsx from "clsx";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { getAdjacentTopics } from "@/lib/content/branches";
import surface from "@/components/sections/surface.module.css";
import styles from "./topic-nav.module.css";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";

type TopicItems = Record<string, { title?: string } | undefined>;

/**
 * Previous / next topic at the end of an article: two rounded cards, each
 * with the topic's title and the round arrow of the branch cards.
 */
export function TopicNav() {
  const pathname = usePathname();
  const tMeta = useTranslations("home.topics.meta");
  const tTopics = useTranslations("home.topics");

  if (!pathname) return null;

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length < 2) return null;

  const [branchSlug, topicSlug] = segments;
  const { prev, next } = getAdjacentTopics(branchSlug, topicSlug);

  if (!prev && !next) return null;

  const items = tTopics.raw("items") as TopicItems;
  const titleOf = (slug: string, fallback: string) => items[slug]?.title ?? fallback;

  return (
    <nav
      aria-label="Topic navigation"
      className="mt-12 grid grid-cols-1 gap-2 md:mt-16 md:grid-cols-2 md:gap-3"
    >
      {prev ? (
        <Link
          href={`/${prev.branch.slug}/${prev.topic.slug}`}
          rel="prev"
          className={clsx(surface.card, styles.card, styles.prev)}
        >
          <span aria-hidden="true" className={styles.arrow}><ArrowLeft size={16} /></span>
          <span className={styles.text}>
            <span className={styles.label}>{tMeta("previous")}</span>
            <span className={styles.title}>{titleOf(prev.topic.slug, prev.topic.title)}</span>
          </span>
        </Link>
      ) : (
        <div className="hidden md:block" />
      )}
      {next ? (
        <Link
          href={`/${next.branch.slug}/${next.topic.slug}`}
          rel="next"
          className={clsx(surface.card, styles.card, styles.next)}
        >
          <span className={styles.text}>
            <span className={styles.label}>{tMeta("next")}</span>
            <span className={styles.title}>{titleOf(next.topic.slug, next.topic.title)}</span>
          </span>
          <span aria-hidden="true" className={styles.arrow}><ArrowRight size={16} /></span>
        </Link>
      ) : null}
    </nav>
  );
}
