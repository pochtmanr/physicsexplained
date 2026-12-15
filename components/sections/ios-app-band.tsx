import Image from "next/image";
import { Check } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { AppleMark } from "@/components/ui/apple-mark";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/lib/seo/config";
import surface from "./surface.module.css";
import styles from "./ios-app-band.module.css";

/**
 * App screenshots, shown left to right in the well. Put the files in
 * public/images/landing/ios/ (portrait, about 1179×2556, AVIF or WebP).
 * While this is empty the well shows drawn phone outlines instead.
 */
const SCREENS: ReadonlyArray<{ src: string; width: number; height: number }> = [];

/** The iPhone and iPad app, as a wide card under the teaching rules. */
export async function IosAppBand() {
  const t = await getTranslations("home.iosApp");
  const features = t.raw("features") as string[];

  return (
    <div
      className={`${surface.card} mt-2 grid grid-cols-1 gap-2 p-2 md:mt-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,46%)]`}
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
        <div className="mt-auto flex flex-col items-start gap-3 pt-8 md:flex-row md:items-center">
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
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
            {t("meta")}
          </span>
        </div>
      </div>

      <div
        className={`${surface.well} ${styles.well}`}
        style={{ borderRadius: "calc(var(--radius-tile) - 4px)" }}
      >
        {SCREENS.length > 0 ? (
          <div className={styles.screens}>
            {SCREENS.map((s, i) => (
              <Image
                key={s.src}
                src={s.src}
                width={s.width}
                height={s.height}
                alt={t("screenAlt", { n: i + 1 })}
                sizes="(min-width: 1024px) 14vw, 30vw"
                className={styles.screen}
              />
            ))}
          </div>
        ) : (
          <div className={styles.screens} aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className={styles.phone}>
                <span className={styles.island} />
                <span className={styles.lineWide} />
                <span className={styles.line} />
                <span className={styles.figureBox} />
                <span className={styles.line} />
                <span className={styles.lineShort} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
