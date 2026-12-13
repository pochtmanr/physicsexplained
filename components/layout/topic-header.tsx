import clsx from "clsx";
import type { ReactNode } from "react";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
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
  const text = (
    <>
      {/* The bookmark shows only on pages that can be saved (it reads the path). */}
      <div className="flex items-start justify-between gap-3">
        <div className={SECTION_TAG}>{eyebrow}</div>
        <SaveButton variant="labelled" className="-my-1.5" />
      </div>
      <h1
        className={clsx(
          "mt-4 max-w-[24ch] uppercase leading-[1.06] tracking-tight text-[var(--color-fg-0)] break-words",
          media ? mediaTitleSize(title) : "text-4xl md:text-6xl xl:text-7xl",
        )}
      >
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-5 max-w-[60ch] text-lg italic text-[var(--color-fg-1)] md:mt-6 md:text-xl">
          {subtitle}
        </p>
      ) : null}
    </>
  );

  return (
    <header
      data-article-slot="header"
      className={clsx(
        surface.card,
        "relative mb-8 overflow-hidden md:mb-12",
        media ? "p-2" : "px-5 py-9 md:px-8 md:py-14 xl:px-10 xl:py-16",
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
          <div className="min-w-0 self-center px-3 pt-5 pb-7 md:px-6 md:py-10 xl:px-8">{text}</div>
          {/* After the title in reading order, above it on a phone. */}
          <div className="order-first min-w-0 md:order-none">{media}</div>
        </div>
      ) : (
        <div className="relative">{text}</div>
      )}
    </header>
  );
}
