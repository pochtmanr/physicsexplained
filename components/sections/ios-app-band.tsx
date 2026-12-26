import { Check, ArrowRight } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AppleMark } from "@/components/ui/apple-mark";
import { buttonVariants } from "@/components/ui/button";
import { DeviceStage, DeviceTrio } from "@/components/app/device-mockups";
import { SITE } from "@/lib/seo/config";
import surface from "./surface.module.css";

/** The iPhone and iPad app, as a wide card under the teaching rules. */
export async function IosAppBand() {
  const t = await getTranslations("home.iosApp");
  const features = t.raw("features") as string[];

  return (
    <div
      className={`${surface.card} mt-2 grid grid-cols-1 gap-2 p-2 md:mt-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,48%)]`}
    >
      <div className="flex min-w-0 flex-col px-4 py-6 md:p-8">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
          {t("eyebrow")}
        </div>
        <h3 className="mt-4 text-2xl tracking-tight text-[var(--color-fg-0)] md:text-3xl">
          {t("titleLead")}{" "}
          <span className="font-display italic text-[var(--color-cyan)]">{t("titleHighlight")}</span>
        </h3>
        <p className="mt-4 max-w-[52ch] text-sm text-[var(--color-fg-1)] md:text-base">{t("body")}</p>
        <ul className="mt-5 space-y-2 text-sm text-[var(--color-fg-1)] md:text-base">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check
                aria-hidden="true"
                size={16}
                className="mt-1 shrink-0 text-[var(--color-cyan)]"
              />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col items-start gap-x-5 gap-y-3 pt-8 md:flex-row md:flex-wrap md:items-center">
          <a
            href={SITE.iosApp.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("ctaAria")}
            className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link" })}
          >
            <AppleMark className="size-3.5 shrink-0 -mt-0.5" />
            {t("cta")}
          </a>
          <Link
            href="/app"
            className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-[var(--color-fg-1)] transition-colors hover:text-[var(--color-cyan)] md:text-base"
          >
            {t("more")}
            <ArrowRight
              aria-hidden="true"
              size={16}
              className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
            {t("meta")}
          </span>
        </div>
      </div>

      <DeviceStage
        seed="landing"
        className={`${surface.well} min-h-[16rem] px-4 py-8 md:px-8 md:py-10`}
      >
        <DeviceTrio
          alts={{ iphone: t("alt.iphone"), ipad: t("alt.ipad"), duo: t("alt.duo") }}
          width={{ base: 88, lg: 42 }}
        />
      </DeviceStage>
    </div>
  );
}
