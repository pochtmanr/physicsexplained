import clsx from "clsx";
import type { ReactNode } from "react";
import { SECTION_TAG } from "@/components/sections/section-shell";
import styles from "./article.module.css";

export interface SectionProps {
  /** Numeric section index, e.g. 1, 2, 3 */
  index: number;
  /** Section heading */
  title: string;
  children: ReactNode;
  className?: string;
  /** Anchor for in-page links (e.g. a contents list). */
  id?: string;
}

/**
 * A numbered section of an article: a mono "§ 01" tag in the home sections'
 * eyebrow style over the heading. Prose inside keeps a reading measure;
 * figures and tables use the full column (article.module.css).
 */
export function Section({ index, title, children, className, id }: SectionProps) {
  const indexStr = String(index).padStart(2, "0");
  return (
    <section
      id={id}
      className={clsx("mb-14 md:mb-20", id && "scroll-mt-[calc(var(--nav-offset)+1.5rem)]", className)}
    >
      <div className="mb-5 md:mb-6">
        <div className={clsx(SECTION_TAG, "flex items-center gap-3")}>
          <span className="tabular-nums">§&#8239;{indexStr}</span>
          <span
            aria-hidden="true"
            className="h-px w-10 bg-[color-mix(in_srgb,var(--color-cyan-dim)_50%,transparent)]"
          />
        </div>
        <h2 className="mt-3 max-w-[var(--article-measure,32ch)] text-2xl leading-[1.15] tracking-tight text-[var(--color-fg-0)] md:text-3xl xl:text-4xl">
          {title}
        </h2>
      </div>
      <div className={clsx(styles.measure, "prose prose-invert max-w-none text-[var(--color-fg-0)]")}>
        {children}
      </div>
    </section>
  );
}
