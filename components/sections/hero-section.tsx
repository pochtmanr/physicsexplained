import { ArrowRight } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { AppleMark } from "@/components/ui/apple-mark";
import { buttonVariants } from "@/components/ui/button";
import { PAGE_SHELL } from "@/lib/layout";
import { SITE } from "@/lib/seo/config";
import { EquationDrift } from "./physics-ask-bg/equation-drift";
import { MagnetarFigure } from "./hero-figure/magnetar-figure";
import figure from "./hero-figure/magnetar-figure.module.css";

/** The grid is strongest in the middle and gone well before the edges. */
const GRID_MASK = "radial-gradient(ellipse 85% 80% at 50% 50%, #000 0%, transparent 78%)";

/** The backdrop fades only in its outer band. */
const SOFT_EDGES =
  "[mask-image:radial-gradient(ellipse_95%_90%_at_50%_50%,#000_65%,transparent_100%)]";

/** The figure fades out from its middle, so it has no hard edge. */
const FADE_EDGES =
  "[mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,#000_40%,transparent_100%)]";

/**
 * The home page's opening: no card, straight on the page. Headline, one line
 * on what the site is, two buttons; the magnetar beside them from `lg`.
 */
export async function HeroSection() {
  const t = await getTranslations("home.hero");

  return (
    <section className={`${PAGE_SHELL} relative isolate`}>
      {/* Oscilloscope graticule and a phosphor glow, as on the Ask page: a 40px
          grid of hairlines faded radially, with a soft cyan light under it. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-grid) 1px, transparent 1px), linear-gradient(90deg, var(--color-grid) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            backgroundPosition: "center",
            WebkitMaskImage: GRID_MASK,
            maskImage: GRID_MASK,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 55% at 68% 50%, color-mix(in srgb, var(--color-cyan) 8%, transparent), transparent 70%)",
          }}
        />
      </div>

      {/* Drifting formulas behind the whole hero, as on the Ask section's
          "answers" card; only the outer edges fade, so they never end in a line. */}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${SOFT_EDGES}`}>
        <EquationDrift />
      </div>

      <div className="grid grid-cols-1 items-center gap-8 pt-10 pb-12 md:pt-16 md:pb-16 lg:min-h-[min(64vh,580px)] lg:grid-cols-[minmax(0,1fr)_minmax(18rem,42%)] lg:pb-20">
        <div className="min-w-0 px-2 text-start md:px-4">
          <h1 className="max-w-[18ch] text-[2.25rem] leading-[1.05] tracking-tight text-[var(--color-fg-0)] text-balance md:text-5xl xl:text-6xl">
            {t("titleLead")}{" "}
            <span className="font-display italic text-[var(--color-cyan)]">{t("titleHighlight")}</span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-base text-[var(--color-fg-1)] md:mt-6 md:text-lg xl:text-xl">
            {t("subtitle")}
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center md:mt-10">
            <a
              href="#branches"
              className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link justify-center" })}
            >
              {t("ctaPrimary")}
              <ArrowRight aria-hidden="true" size={14} className="rtl:-scale-x-100" />
            </a>
            <a
              href={SITE.iosApp.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("ctaAppStoreAria")}
              className={buttonVariants({ variant: "ghost", size: "hero", className: "nav-link justify-center" })}
            >
              <AppleMark className="size-3.5 shrink-0 -mt-0.5" />
              {t("ctaAppStore")}
            </a>
          </div>
        </div>

        {/* Decorative: the magnetar on the page itself, from lg. */}
        <div
          aria-hidden="true"
          className={`relative hidden aspect-square w-full min-w-0 text-[var(--color-cyan-dim)] lg:block ${FADE_EDGES}`}
        >
          <MagnetarFigure className={figure.inWell} />
        </div>
      </div>
    </section>
  );
}
