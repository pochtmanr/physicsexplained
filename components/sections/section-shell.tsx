import type { ReactNode } from "react";
import clsx from "clsx";
import { PAGE_SHELL } from "@/lib/layout";
import type { AppIcon } from "@/components/ui/icons";
import styles from "./surface.module.css";

/** Classes shared by every home section's eyebrow and heading. */
export const SECTION_TAG =
  "font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]";
export const SECTION_TITLE =
  "text-[1.75rem] tracking-tight leading-[1.1] text-[var(--color-fg-0)] md:text-4xl xl:text-5xl";

/** A section title with a cyan icon before it, sized to the text. */
export function IconTitle({ icon: Icon, children, mirror = false }: { icon: AppIcon; children: ReactNode; mirror?: boolean }) {
  return (
    <>
      <Icon
        aria-hidden="true"
        size="0.85em"
        className={clsx(
          "me-[0.3em] inline-block align-[-0.05em] text-[var(--color-cyan)]",
          mirror && "rtl:-scale-x-100",
        )}
      />
      {children}
    </>
  );
}

interface Props {
  id?: string;
  title: ReactNode;
  /** Classes added to the heading, e.g. `uppercase`. */
  titleClassName?: string;
  intro?: ReactNode;
  /** Buttons under the intro. */
  actions?: ReactNode;
  /** A short note opposite the intro (stack layout only). */
  aside?: ReactNode;
  /**
   * `stack`: heading and intro above the tray.
   * `split-start` / `split-end`: from `lg`, the intro and actions sit beside
   * the tray, at the start or the end. Below `lg` they stack.
   */
  layout?: "stack" | "split-start" | "split-end";
  /**
   * Split layouts only: from `lg`, put the heading above the intro in the side
   * column, so the tray starts at the top of the section.
   */
  titleBeside?: boolean;
  /** The cards. Rendered inside the tray. */
  children: ReactNode;
}

/**
 * A home page section: a rounded shell holding the heading and intro, with a
 * darker tray inside it for the section's cards.
 */
export function SectionShell({
  id,
  title,
  titleClassName,
  intro,
  actions,
  aside,
  layout = "stack",
  titleBeside = false,
  children,
}: Props) {
  const split = layout !== "stack";
  const hasLead = Boolean(intro || actions || aside);
  const beside = split && titleBeside;

  return (
    <section id={id} className={`${PAGE_SHELL} mt-2 scroll-mt-[calc(var(--nav-h)+0.5rem)] md:mt-4`}>
      <div className={clsx(styles.shell, "p-2 md:p-4")}>
        <div
          className={clsx(
            split && "lg:grid lg:grid-cols-12 lg:gap-x-4",
            // The second row takes the tray's spare height, not the heading's.
            beside && "lg:grid-rows-[auto_1fr]",
          )}
        >
          <header
            className={clsx(
              "px-4 pt-9 md:px-8 md:pt-12",
              hasLead ? "pb-5 md:pb-6" : "pb-7 md:pb-10",
              split && (beside ? "lg:col-span-4" : "lg:col-span-12"),
              beside && layout === "split-end" && "lg:col-start-9",
            )}
          >
            <h2 className={clsx(SECTION_TITLE, titleClassName)}>{title}</h2>
          </header>

          {hasLead ? (
            <div
              className={clsx(
                "px-4 pb-7 md:px-8 md:pb-10",
                split
                  ? "lg:col-span-4 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] lg:self-start"
                  : "flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10",
                layout === "split-end" && (beside ? "lg:col-start-9" : "lg:order-2"),
              )}
            >
              <div className="min-w-0">
                {intro ? (
                  <p className="max-w-[52ch] text-sm text-[var(--color-fg-1)] md:text-lg xl:text-xl">
                    {intro}
                  </p>
                ) : null}
                {actions ? (
                  <div
                    className={clsx(
                      "flex flex-col gap-3 md:flex-row md:flex-wrap",
                      intro && "mt-6 md:mt-8",
                    )}
                  >
                    {actions}
                  </div>
                ) : null}
              </div>
              {aside && !split ? <div className="shrink-0">{aside}</div> : null}
            </div>
          ) : null}

          <div
            className={clsx(
              styles.tray,
              "p-2 md:p-3",
              split && (hasLead || beside ? "lg:col-span-8" : "lg:col-span-12"),
              beside && "lg:row-span-2 lg:row-start-1",
              beside && (layout === "split-end" ? "lg:col-start-1" : "lg:col-start-5"),
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
