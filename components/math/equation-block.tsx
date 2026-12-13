import clsx from "clsx";
import type { ReactNode } from "react";

export interface EquationBlockProps {
  /** Label shown on the left, e.g. "EQ.01" */
  id: string;
  /** KaTeX-rendered children (typically passed from MDX as `$$…$$` block) */
  children: ReactNode;
  className?: string;
}

/**
 * A display-mode equation block: a sunken rounded well with the equation's
 * mono ID in a small pill. Keeps the article's reading measure
 * (`data-measure`, see components/layout/article.module.css).
 */
export function EquationBlock({ id, children, className }: EquationBlockProps) {
  return (
    <div
      data-measure=""
      className={clsx(
        "my-8 rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] px-3 py-3 sm:px-5 sm:py-4",
        className,
      )}
    >
      {id ? (
        <div className="mb-2 inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--color-cyan-dim)_40%,transparent)] bg-[color-mix(in_srgb,var(--color-cyan)_8%,transparent)] px-2.5 py-1 font-mono text-[10px] uppercase leading-none tracking-wider text-[var(--color-cyan-dim)]">
          {id}
        </div>
      ) : null}
      <div className="overflow-x-auto px-1 py-1 text-[var(--color-fg-0)] [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
        {children}
      </div>
    </div>
  );
}
