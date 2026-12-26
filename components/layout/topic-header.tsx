import clsx from "clsx";
import type { ReactNode } from "react";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { ExportMenu } from "@/components/export/export-menu";
import { SaveButton } from "@/components/saved/save-button";

export interface TopicHeaderProps {
  /** Section number label, e.g. "§ 01 · CLASSICAL MECHANICS" */
  eyebrow: ReactNode;
  /** Big title, e.g. "THE PENDULUM" */
  title: ReactNode;
  /** Optional italic/plain subtitle below the title */
  subtitle?: ReactNode;
  /**
   * A picture at the card's end, e.g. a physicist's portrait. Below `md` it
   * sits above the title, at the card's full width.
   */
  media?: ReactNode;
  /** With `media`: the picture is wider than tall, so it gets a wider column. */
  wideMedia?: boolean;
  className?: string;
}

/** Title sizes beside a picture: smaller for long names and long words. */
function mediaTitleSize(title: ReactNode): string {
  const name = typeof title === "string" ? title : "";
  const longestWord = Math.max(0, ...name.split(/[\s-]+/).map((word) => word.length));
  if (name.length > 32) return "text-3xl lg:text-4xl xl:text-5xl";
  if (longestWord > 10) return "text-3xl sm:text-4xl lg:text-5xl xl:text-6xl";
  return "text-4xl lg:text-6xl xl:text-7xl";
}

/**
 * An article's opening card, the same raised card as `PageHero`: eyebrow,
 * title, subtitle. Inside `ArticleLayout` it spans the whole shell
 * (`data-article-slot`, see article.module.css); elsewhere it is a plain
 * block.
 */
export function TopicHeader({
  eyebrow,
  title,
  subtitle,
  media,
  wideMedia = false,
  className,
}: TopicHeaderProps) {
  // Each shows only on the pages it applies to (they read the path): Present
  // on topics and dictionary terms, Save on every page that can be saved.
  const save = (
    <div className="flex shrink-0 items-center gap-2">
      <ExportMenu />
      <SaveButton variant="labelled" />
    </div>
  );
  const heading = (
    <div>
      <h1
        className={clsx(
          "max-w-[24ch] uppercase leading-[1.06] tracking-tight text-[var(--color-fg-0)] break-words",
          media ? mediaTitleSize(title) : "text-3xl md:text-5xl xl:text-6xl",
        )}
      >
        {title}
      </h1>
      {subtitle ? (
        <p className={clsx("max-w-[60ch] italic text-[var(--color-fg-1)]", media ? "mt-5 text-lg md:mt-6 md:text-xl" : "mt-3 text-base md:mt-4 md:text-lg")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );

  return (
    <header
      data-article-slot="header"
      className={clsx(
        surface.card,
        "relative overflow-hidden",
        media ? "mb-8 p-2 md:mb-12" : "mb-6 px-4 py-5 md:mb-8 md:px-6 md:py-7 xl:px-8 xl:py-8",
        className,
      )}
    >
      {/* A soft glow from the end edge, like the "See all" tiles. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(70%_120%_at_100%_0%,color-mix(in_srgb,var(--color-cyan)_8%,transparent)_0%,transparent_60%)] rtl:bg-[radial-gradient(70%_120%_at_0%_0%,color-mix(in_srgb,var(--color-cyan)_8%,transparent)_0%,transparent_60%)]"
      />
      {media ? (
        <div
          className={clsx(
            "relative grid grid-cols-1 gap-2",
            wideMedia
              ? "md:grid-cols-[minmax(0,1fr)_minmax(0,42%)]"
              : "md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_26rem]",
          )}
        >
          {/* Beside the picture the text starts at its top edge and the
              bookmark sits at its foot, however tall the picture is. */}
          <div className="flex min-w-0 flex-col items-start justify-between gap-6 px-3 pt-4 pb-3 md:gap-10 md:px-5 md:pt-5 md:pb-4 xl:px-6 xl:pt-6 xl:pb-5">
            <div className="flex w-full min-w-0 flex-col gap-4">
              <div className={SECTION_TAG}>{eyebrow}</div>
              {heading}
            </div>
            {save}
          </div>
          {/* After the title in reading order, above it on a phone. */}
          <div className="order-first min-w-0 md:order-none">{media}</div>
        </div>
      ) : (
        <div className="relative flex flex-col gap-3 md:gap-4">
          {/* The eyebrow is as tall as the button, so both share a centre line
              and the button stays level with the first line if it wraps. */}
          <div className="flex items-start justify-between gap-4">
            <div className={clsx(SECTION_TAG, "min-w-0 py-[calc((2rem_-_1lh)/2)]")}>{eyebrow}</div>
            {save}
          </div>
          {heading}
        </div>
      )}
    </header>
  );
}
