import { Check, ArrowRight } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AppleMark } from "@/components/ui/apple-mark";
import { buttonVariants } from "@/components/ui/button";
import { DeviceStage, DeviceTrio } from "@/components/app/device-mockups";
import { SITE } from "@/lib/seo/config";
import surface from "./surface.module.css";

/**
 * The iPhone and iPad app, as a wide, low card under the teaching rules: the
 * three devices close together, in a group up to 40rem wide whose lower part
 * the well cuts off, so the card stays low.
 */
export async function IosAppBand() {
  const t = await getTranslations("home.iosApp");
  const features = t.raw("features") as string[];

  return (
    <div
      className={`${surface.card} mt-2 grid grid-cols-1 gap-2 p-2 md:mt-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,48%)]`}
    >
      <div className="flex min-w-0 flex-col px-4 py-5 md:p-6">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
          {t("eyebrow")}
        </div>
        <h3 className="mt-3 text-2xl tracking-tight text-[var(--color-fg-0)] md:text-3xl">
          {t("titleLead")}{" "}
          <span className="font-display italic text-[var(--color-cyan)]">{t("titleHighlight")}</span>
        </h3>
        <p className="mt-3 max-w-[52ch] text-sm text-[var(--color-fg-1)] md:text-base">{t("body")}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-[var(--color-fg-1)] md:text-base">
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
        <div className="mt-auto flex flex-col items-start gap-x-5 gap-y-3 pt-5 md:flex-row md:flex-wrap md:items-center">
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
            aria-label={t("moreAria")}
            className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-[var(--color-fg-1)] transition-colors hover:text-[var(--color-cyan)] md:text-base"
          >
            {t("more")}
            <ArrowRight
              aria-hidden="true"
              size={16}
              className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>

      <DeviceStage
        seed="landing"
        // A little more of the drawing in view than on other stages, so the
        // lines vary more behind the devices.
        flow={{ tone: "grid", scale: 0.8 }}
        className={`${surface.well} px-4 pt-6 md:px-6 md:pt-7`}
      >
        <DeviceTrio
          cropped
          alts={{ iphone: t("alt.iphone"), ipad: t("alt.ipad"), duo: t("alt.duo") }}
          width={{ base: 92, lg: 42 }}
          className="!max-w-[40rem] self-end"
        />
      </DeviceStage>
    </div>
  );
}
