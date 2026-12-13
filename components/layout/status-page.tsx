import type { ReactNode } from "react";
import clsx from "clsx";
import { PAGE_SHELL } from "@/lib/layout";
import surface from "@/components/sections/surface.module.css";

/**
 * A full-page status card for 404 and error pages: a rounded shell holding a
 * raised card with a large faint code behind the text, the same surfaces as
 * `PageHero`. Plain markup with no server-only imports, so the client error
 * boundary can use it too.
 */
export function StatusPage({
  code,
  eyebrow,
  title,
  intro,
  actions,
  footnote,
}: {
  /** Large faint numeral behind the card, e.g. "404". */
  code: string;
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  /** Small mono line under the actions (an error digest). */
  footnote?: ReactNode;
}) {
  return (
    <main className={clsx(PAGE_SHELL, "flex flex-1 flex-col pt-2 pb-6 md:pt-4 md:pb-10")}>
      <div className={clsx(surface.shell, "flex flex-1 flex-col p-2 md:p-4")}>
        <section
          className={clsx(
            surface.card,
            "relative flex min-h-[60vh] flex-1 flex-col justify-center overflow-hidden px-5 py-14 md:px-10 md:py-20 xl:px-16",
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_100%_0%,color-mix(in_srgb,var(--color-magenta)_9%,transparent)_0%,transparent_65%)] rtl:bg-[radial-gradient(60%_90%_at_0%_0%,color-mix(in_srgb,var(--color-magenta)_9%,transparent)_0%,transparent_65%)]"
          />
          <span
            aria-hidden="true"
            dir="ltr"
            className="pointer-events-none absolute -bottom-[0.18em] end-4 select-none font-mono text-[9rem] leading-none tracking-tight text-[color-mix(in_srgb,var(--color-fg-4)_40%,transparent)] md:end-10 md:text-[14rem] xl:text-[18rem]"
          >
            {code}
          </span>
          <div className="relative max-w-[44rem]">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-magenta)]">
              {eyebrow}
            </div>
            <h1 className="mt-4 text-3xl leading-[1.08] tracking-tight text-[var(--color-fg-0)] break-words md:text-5xl xl:text-6xl">
              {title}
            </h1>
            {intro ? (
              <p className="mt-5 max-w-[56ch] text-base text-[var(--color-fg-1)] md:mt-6 md:text-lg">
                {intro}
              </p>
            ) : null}
            {actions ? (
              <div className="mt-8 flex flex-col gap-3 md:mt-10 md:flex-row md:flex-wrap">
                {actions}
              </div>
            ) : null}
            {footnote ? (
              <p className="mt-6 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
                {footnote}
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
