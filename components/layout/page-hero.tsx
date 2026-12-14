import type { ReactNode } from "react";
import clsx from "clsx";
import { PAGE_SHELL } from "@/lib/layout";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";

interface Props {
  eyebrow: ReactNode;
  title: ReactNode;
  /** Classes added to the h1, e.g. `uppercase`. */
  titleClassName?: string;
  intro?: ReactNode;
  /** A mono stat line under the intro, e.g. "12 topics · 140 min". */
  meta?: ReactNode;
  /** Classes for the meta line (e.g. a magenta tone for "in development"). */
  metaClassName?: string;
  /** Buttons under the intro. */
  actions?: ReactNode;
  /** Decorative figure, shown from `lg` in a sunken well at the card's end. */
  figure?: ReactNode;
  /** Extra content inside the shell, below the card (e.g. a form). */
  children?: ReactNode;
}

/**
 * A page's opening block in the rounded system: a shell holding a raised card,
 * text at the start and an optional figure in a full-height well at the end.
 * The same shape as the home hero and the branch cards.
 */
export function PageHero({
  eyebrow,
  title,
  titleClassName,
  intro,
  meta,
  metaClassName,
  actions,
  figure,
  children,
}: Props) {
  return (
    <section className={`${PAGE_SHELL} pt-2 md:pt-4`}>
      <div className={clsx(surface.shell, "p-2 md:p-4")}>
        <div
          className={clsx(
            surface.card,
            "grid grid-cols-1 gap-2 p-2",
            figure && "lg:grid-cols-[minmax(0,1fr)_minmax(16rem,38%)]",
          )}
        >
          {/* The text starts at the card's top; the buttons sit at its foot. */}
          <div className="flex min-w-0 flex-col px-4 py-6 md:p-8">
            <div className={SECTION_TAG}>{eyebrow}</div>
            <h1
              className={clsx(
                "mt-4 max-w-[22ch] text-3xl tracking-tight leading-[1.08] text-[var(--color-fg-0)] break-words md:text-5xl xl:text-6xl",
                titleClassName,
              )}
            >
              {title}
            </h1>
            {intro ? (
              <p className="mt-5 max-w-[60ch] text-sm text-[var(--color-fg-1)] md:mt-6 md:text-lg">
                {intro}
              </p>
            ) : null}
            {meta ? (
              <div
                className={clsx(
                  "mt-6 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)] md:mt-8",
                  metaClassName,
                )}
              >
                {meta}
              </div>
            ) : null}
            {actions ? (
              <div className="mt-auto flex flex-col gap-3 pt-8 md:pt-10 md:flex-row md:flex-wrap">
                {actions}
              </div>
            ) : null}
          </div>
          {figure ? (
            <div
              aria-hidden="true"
              className={clsx(surface.well, "relative hidden min-h-[260px] overflow-hidden lg:block")}
            >
              <div className="absolute inset-4">{figure}</div>
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
