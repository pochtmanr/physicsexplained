import { GitBranch } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { AppleMark } from "@/components/ui/apple-mark";
import { buttonVariants } from "@/components/ui/button";
import { PAGE_SHELL } from "@/lib/layout";
import { SITE } from "@/lib/seo/config";
import { EquationDrift } from "./physics-ask-bg/equation-drift";
import { MagnetarFigure } from "./hero-figure/magnetar-figure";
import figure from "./hero-figure/magnetar-figure.module.css";
import surface from "./surface.module.css";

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
                <GitBranch aria-hidden="true" size={14} />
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
