import type { ReactNode } from "react";
import clsx from "clsx";
import { PAGE_SHELL } from "@/lib/layout";
import surface from "@/components/sections/surface.module.css";
import { IconTitle } from "@/components/ui/icon-title";
import type { AppIcon } from "@/components/ui/icons";

interface Props {
  title: ReactNode;
  /** A cyan icon before the title: the one the page has in the nav. */
  icon?: AppIcon;
  /** Flip the icon in right-to-left locales (arrows, branches). */
  mirrorIcon?: boolean;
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
 * A page's opening block in the rounded system: an icon and title, the intro under
 * it, no label above. A shell holding a raised card, text at the start and an
 * optional figure in a full-height well at the end.
 * The same shape as the home hero and the branch cards.
 */
export function PageHero({
  title,
  icon,
  mirrorIcon = false,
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
          <div className="flex min-w-0 flex-col px-4 py-5 md:p-8">
            <h1
              className={clsx(
                "max-w-[24ch] text-page tracking-tight text-[var(--color-fg-0)] break-words",
                titleClassName,
              )}
            >
              {icon ? (
                <IconTitle icon={icon} mirror={mirrorIcon}>
                  {title}
                </IconTitle>
              ) : (
                title
              )}
            </h1>
            {intro ? (
              <p className="mt-3 max-w-[58ch] text-lead text-[var(--color-fg-2)] md:mt-4">
                {intro}
              </p>
            ) : null}
            {meta ? (
              <div
                className={clsx(
                  "mt-4 text-meta tabular-nums text-[var(--color-fg-3)] md:mt-5",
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
