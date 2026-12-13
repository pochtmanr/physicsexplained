import clsx from "clsx";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Topic } from "@/lib/content/types";
import surface from "@/components/sections/surface.module.css";

interface TopicCardProps {
  branchSlug: string;
  topic: Topic;
}

function extractFigNumber(eyebrow: string): string {
  const match = eyebrow.match(/\d+/);
  return match ? match[0] : "";
}

/**
 * A topic in a branch page's tray: a rounded tile with the figure eyebrow, a
 * round arrow, the title and subtitle, and the reading time pinned to the
 * bottom. Coming-soon topics render as a muted, non-linking tile.
 */
export async function TopicCard({ branchSlug, topic }: TopicCardProps) {
  const tTopics = await getTranslations("home.topics");
  const tMeta = await getTranslations("home.topics.meta");
  const tBranches = await getTranslations("home.branches");

  const items = tTopics.raw("items") as Record<
    string,
    { title?: string; subtitle?: string; eyebrow?: string } | undefined
  >;
  const item = items[topic.slug];
  const title = item?.title ?? topic.title;
  const subtitle = item?.subtitle ?? topic.subtitle;
  const eyebrow = item?.eyebrow ?? topic.eyebrow;
  const number = extractFigNumber(eyebrow);
  const soon = topic.status === "coming-soon";

  const body = (
    <>
      {/* Faint watermark numeral at the card's end */}
      {number ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -end-1 select-none font-display text-[112px] font-semibold leading-none text-[var(--color-cyan)] opacity-[0.05] transition-[opacity,translate] duration-[400ms] ease-out group-hover:-translate-y-1 group-hover:opacity-[0.12] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 md:text-[144px]"
        >
          {number}
        </span>
      ) : null}

      <div className="relative flex items-start justify-between gap-3">
        <div className="pt-1 font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
          {eyebrow}
        </div>
        {soon ? (
          <span className="shrink-0 rounded-full border border-[var(--color-fg-4)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-fg-3)]">
            {tBranches("comingSoon")}
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-3)] text-[0.95rem] leading-none text-[var(--color-fg-2)] transition-[rotate,color,border-color] duration-[240ms] ease-out group-hover:-rotate-45 group-hover:border-[var(--color-cyan)] group-hover:text-[var(--color-cyan)] group-focus-visible:-rotate-45 group-focus-visible:border-[var(--color-cyan)] group-focus-visible:text-[var(--color-cyan)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:rotate-45 rtl:group-focus-visible:rotate-45"
          >
            →
          </span>
        )}
      </div>

      <h3
        className={clsx(
          "relative mt-4 text-lg uppercase leading-[1.15] tracking-tight md:text-xl",
          soon
            ? "text-[var(--color-fg-2)]"
            : "text-[var(--color-fg-0)] transition-colors duration-[240ms] group-hover:text-[var(--color-cyan)] group-focus-visible:text-[var(--color-cyan)] motion-reduce:transition-none",
        )}
      >
        {title}
      </h3>
      <p
        className={clsx(
          "relative mt-2.5 text-sm",
          soon ? "text-[var(--color-fg-3)]" : "text-[var(--color-fg-1)]",
        )}
      >
        {subtitle}
      </p>

      {topic.readingMinutes > 0 && (
        <div className="relative mt-auto pt-6 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
          {tMeta("readingTime", { minutes: topic.readingMinutes })}
        </div>
      )}
    </>
  );

  const shape =
    "group relative flex h-full min-h-[200px] flex-col overflow-hidden p-5 md:min-h-[230px] md:p-6";

  if (soon) {
    return <div className={clsx(surface.card, shape, "opacity-60")}>{body}</div>;
  }

  return (
    <Link href={`/${branchSlug}/${topic.slug}`} className={clsx(surface.card, shape)}>
      {body}
    </Link>
  );
}
