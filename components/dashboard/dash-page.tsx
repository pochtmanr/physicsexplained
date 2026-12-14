import type { ReactNode } from "react";
import clsx from "clsx";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";

/** One page of the dashboard: a title card, then its sections. */
export function DashPage({
  tag,
  title,
  intro,
  actions,
  header,
  children,
}: {
  /** Replaces the title card; `tag`, `title`, `intro` and `actions` are then unused. */
  header?: ReactNode;
  tag?: ReactNode;
  title?: ReactNode;
  intro?: ReactNode;
  /** Buttons at the end of the title card. */
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="flex flex-col gap-2 px-2 pt-2 pb-4 md:gap-4 md:p-0">
      {header ?? (
        <header
          className={clsx(
            surface.shell,
            "relative overflow-hidden px-5 py-7 md:px-8 md:py-9",
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_140%_at_100%_0%,color-mix(in_srgb,var(--color-cyan)_9%,transparent)_0%,transparent_60%)] rtl:bg-[radial-gradient(70%_140%_at_0%_0%,color-mix(in_srgb,var(--color-cyan)_9%,transparent)_0%,transparent_60%)]"
          />
          <div className="relative flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div className="min-w-0">
              <div className={SECTION_TAG}>{tag}</div>
              <h1 className="mt-3 text-3xl leading-[1.1] tracking-tight text-[var(--color-fg-0)] md:text-4xl">
                {title}
              </h1>
              {intro ? (
                <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--color-fg-1)] md:text-base">
                  {intro}
                </p>
              ) : null}
            </div>
            {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
          </div>
        </header>
      )}
      {children}
    </main>
  );
}

/** A titled block on a dashboard page: a shell with its content in a tray. */
export function DashSection({
  title,
  action,
  children,
  className,
  flush = false,
}: {
  title: ReactNode;
  /** A link or count at the end of the title row. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  /** The content draws its own surfaces; leave out the tray. */
  flush?: boolean;
}) {
  return (
    <section className={clsx(surface.shell, "flex flex-col p-2 md:p-3", className)}>
      <div className="flex min-h-9 items-center justify-between gap-3 px-2 pb-2 md:px-3">
        <h2 className={SECTION_TAG}>{title}</h2>
        {action}
      </div>
      {flush ? children : <div className={clsx(surface.tray, "flex-1 p-2 md:p-3")}>{children}</div>}
    </section>
  );
}

/** What a block shows when there is nothing in it yet: a line and one action. */
export function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode;
  title: ReactNode;
  text: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center px-4 py-10 text-center">
      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] text-[var(--color-cyan-dim)]"
      >
        {icon}
      </span>
      <p className="mt-4 text-base text-[var(--color-fg-0)]">{title}</p>
      <p className="mt-1.5 max-w-[44ch] text-sm leading-relaxed text-[var(--color-fg-2)]">{text}</p>
      {action ? <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </div>
  );
}

/** Small "see all" link for a section's title row. */
export const SECTION_LINK =
  "nav-link inline-flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-2)] outline-none transition-colors hover:text-[var(--color-cyan)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]";
