import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import { formatBlogDate } from "@/lib/blog/format";
import { blogPath } from "@/lib/blog/paths";
import { readingMinutes } from "@/lib/blog/text";
import type { BlogCard, BlogCategory } from "@/lib/blog/types";
import { figureImageUrl } from "@/lib/storage-url";

/** The card's words, in the page's language. */
export interface PostCardLabels {
  category: Record<BlogCategory, string>;
  minutes: (count: number) => string;
  /** Marks a post shown in English on a page in another language. */
  english: string;
}

interface Props {
  card: BlogCard;
  /** The page's language. A card in another language links to that language's page. */
  locale: string;
  labels: PostCardLabels;
  /** The lead story: picture beside the text from `lg`, larger title. */
  lead?: boolean;
  heading?: "h2" | "h3";
  /** Load the picture at once: for the first card on a page. */
  eager?: boolean;
}

/**
 * A post in a list: its picture, category and date, title, summary and
 * reading time. The whole card is the link.
 */
export function PostCard({ card, locale, labels, lead = false, heading: Heading = "h3", eager = false }: Props) {
  const foreign = card.locale !== locale;
  const cover = card.cover;
  return (
    <Link
      href={blogPath.post(card.slug)}
      locale={foreign ? card.locale : undefined}
      lang={foreign ? card.locale : undefined}
      className={clsx(
        surface.card,
        "group flex h-full flex-col overflow-hidden p-2",
        lead && "lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-2",
      )}
    >
      {cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={figureImageUrl(cover.src)}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          className={clsx(
            "w-full rounded-[calc(var(--radius-tile)-0.25rem)] bg-[var(--color-surface-2)] object-cover",
            lead ? "aspect-[16/9] lg:h-full lg:min-h-[18rem]" : "aspect-[16/9]",
          )}
        />
      ) : null}
      <div className={clsx("flex min-w-0 flex-1 flex-col", lead ? "p-4 md:p-6 lg:p-8" : "p-3 md:p-4")}>
        <div className="flex items-start justify-between gap-3">
          <p className="ui-eyebrow pt-1 text-xs text-[var(--color-cyan-dim)]">
            {labels.category[card.category]}
            <span aria-hidden="true" className="px-1.5 text-[var(--color-fg-3)]">·</span>
            <time dateTime={card.publishedAt} className="text-[var(--color-fg-3)]">
              {formatBlogDate(card.publishedAt, locale)}
            </time>
          </p>
          <span
            aria-hidden="true"
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] text-[var(--color-fg-2)] transition-[transform,color,border-color] duration-[240ms] ease-out group-hover:-rotate-45 group-hover:border-[var(--color-cyan)] group-hover:text-[var(--color-cyan)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:rotate-45"
          >
            <ArrowRight size={14} />
          </span>
        </div>
        {/* A title left in English stays left-to-right inside a Hebrew page. */}
        <Heading
          dir="auto"
          className={clsx(
            "mt-3 text-start font-display tracking-tight text-[var(--color-fg-0)] break-words",
            lead ? "text-2xl leading-[1.15] md:text-3xl xl:text-4xl" : "text-xl leading-[1.2]",
          )}
        >
          {card.title}
        </Heading>
        {card.summary ? (
          <p
            dir="auto"
            className={clsx(
              "mt-3 text-start leading-relaxed text-[var(--color-fg-1)]",
              lead ? "text-base line-clamp-4" : "text-sm line-clamp-3",
            )}
          >
            {card.summary}
          </p>
        ) : null}
        <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-meta tabular-nums text-[var(--color-fg-3)]">
          <span>{labels.minutes(readingMinutes(card.wordCount))}</span>
          {foreign ? (
            <span className="rounded-full border border-[var(--color-fg-4)] px-2 py-0.5 text-[11px] text-[var(--color-fg-2)]">
              {labels.english}
            </span>
          ) : null}
        </p>
      </div>
    </Link>
  );
}
