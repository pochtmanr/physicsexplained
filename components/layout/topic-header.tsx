import clsx from "clsx";
import type { ReactNode } from "react";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";

export interface TopicHeaderProps {
  /** Section number label, e.g. "§ 01 · CLASSICAL MECHANICS" */
  eyebrow: ReactNode;
  /** Big title, e.g. "THE PENDULUM" */
  title: ReactNode;
  /** Optional italic/plain subtitle below the title */
  subtitle?: ReactNode;
  className?: string;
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
  className,
}: TopicHeaderProps) {
  return (
    <header
      data-article-slot="header"
      className={clsx(
        surface.card,
        "relative mb-8 overflow-hidden px-5 py-9 md:mb-12 md:px-8 md:py-14 xl:px-10 xl:py-16",
        className,
      )}
    >
      {/* A soft glow from the end edge, like the "See all" tiles. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(70%_120%_at_100%_0%,color-mix(in_srgb,var(--color-cyan)_8%,transparent)_0%,transparent_60%)] rtl:bg-[radial-gradient(70%_120%_at_0%_0%,color-mix(in_srgb,var(--color-cyan)_8%,transparent)_0%,transparent_60%)]"
      />
      <div className="relative">
        <div className={SECTION_TAG}>{eyebrow}</div>
        <h1 className="mt-4 max-w-[24ch] text-4xl uppercase leading-[1.06] tracking-tight text-[var(--color-fg-0)] break-words md:text-6xl xl:text-7xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-[60ch] text-lg italic text-[var(--color-fg-1)] md:mt-6 md:text-xl">
            {subtitle}
          </p>
        ) : null}
      </div>
    </header>
  );
}
