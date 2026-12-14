import { GitBranch } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { PAGE_SHELL } from "@/lib/layout";
import { SITE } from "@/lib/seo/config";
import { EquationDrift } from "./physics-ask-bg/equation-drift";
import { MagnetarFigure } from "./hero-figure/magnetar-figure";
import figure from "./hero-figure/magnetar-figure.module.css";
import surface from "./surface.module.css";

/** Apple's logomark — lucide's `Apple` is a fruit, not the brand. */
function AppleMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 384 512"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9m-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3"></path>
    </svg>
  );
}

export async function HeroSection() {
  const t = await getTranslations("home.hero");

  return (
    <section className={`${PAGE_SHELL} pt-2 md:pt-4`}>
      <div className={`${surface.shell} p-2 md:p-4`}>
        {/* Laid out like a branch card: text at the start, the figure in a
            sunken well that runs the card's full height at the end. */}
        <div
          className={`${surface.card} grid grid-cols-1 gap-2 p-2 lg:min-h-[min(60vh,560px)] lg:grid-cols-[minmax(0,1fr)_minmax(18rem,44%)]`}
        >
          <div className="relative isolate flex min-w-0 flex-col overflow-hidden px-4 py-6 text-start md:p-8 xl:p-10">
            {/* Drifting formulas, as on the Physics.Ask "answers" card. */}
            <div className="absolute inset-0 -z-10">
              <EquationDrift />
            </div>
            <h1 className="max-w-[24ch] text-[2rem] md:text-[2.5rem] xl:text-5xl tracking-tight leading-[1.1] text-[var(--color-fg-0)]">
              {t("titleLead")}{" "}
              <span className="font-display italic text-[var(--color-cyan)]">
                {t("titleHighlight")}
              </span>
            </h1>
            <p className="mt-5 text-sm md:mt-6 md:text-base xl:text-lg text-[var(--color-fg-1)] max-w-[46ch]">
              {t("subtitle")}
            </p>
            {/* The text starts at the card's top; the buttons sit at its foot. */}
            <div className="mt-auto flex flex-col items-start gap-3 pt-8 md:pt-12 md:flex-row md:flex-wrap md:items-center">
              <a
                href={SITE.iosApp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("ctaAppStoreAria")}
                className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link" })}
              >
                <AppleMark className="size-3.5 shrink-0 -mt-0.5" />
                {t("ctaAppStore")}
              </a>
              <a
                href="#branches"
                className={buttonVariants({ variant: "ghost", size: "hero", className: "nav-link" })}
              >
                <GitBranch aria-hidden="true" size={14} strokeWidth={1.6} />
                {t("ctaSecondary")}
              </a>
            </div>
          </div>

          {/* Decorative: a magnetar in a sunken well, from lg. */}
          <div
            className={`${surface.well} relative hidden min-w-0 overflow-hidden text-[var(--color-cyan-dim)] lg:block`}
            // Inset from the card's corner like the branch card's well; set
            // inline because the module's own radius would beat a utility.
            style={{ borderRadius: "calc(var(--radius-tile) - 4px)" }}
          >
            <MagnetarFigure className={figure.inWell} />
          </div>
        </div>
      </div>
    </section>
  );
}
