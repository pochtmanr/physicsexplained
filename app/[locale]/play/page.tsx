import Image from "next/image";
import { Link } from "@/i18n/navigation";
import clsx from "clsx";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PLAYGROUND_SLUGS, getPlayground } from "./_components/playground-meta";
import styles from "./_components/play-index.module.css";
import { PAGE_SHELL } from "@/lib/layout";
import { PageHero } from "@/components/layout/page-hero";
import { ArrowRight, Gamepad2 } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import dict from "@/components/dictionary/dictionary.module.css";
import { locales } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

/** Already on the site, unused elsewhere: an orbit-like ASCII spiral. */
const BACKDROP = "/images/landing/ascii-spiral.avif";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildPageMetadata({
    path: "/play",
    locale,
    title: t("play.indexTitle"),
    description: t("play.indexSubtitle"),
  });
}

export default async function PlayIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  // play/layout.tsx gives the route a fixed-height box for the canvases; the
  // index scrolls inside it.
  return (
    <div className="absolute inset-0 overflow-y-auto bg-[var(--color-bg-0)]">
      <main className="pb-6 md:pb-10">
        <PageHero icon={Gamepad2} title={t("play.indexTitle")} intro={t("play.indexSubtitle")} />

        <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
          <div className={clsx(surface.shell, "p-2 md:p-4")}>
            <div className={clsx(surface.tray, styles.tray, "px-2 pb-28 pt-2 md:px-3 md:pb-40 md:pt-3")}>
              {/* The ASCII spiral fades in toward the bottom, behind the cards. */}
              <div aria-hidden="true" className={styles.backdrop}>
                <Image src={BACKDROP} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className={styles.backdropImage} />
              </div>
              <ul className={clsx(styles.grid, "grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3")}>
                {PLAYGROUND_SLUGS.map((slug) => {
                  const meta = getPlayground(slug)!;
                  return (
                    <li key={slug}>
                      <Link
                        href={`/play/${slug}`}
                        className={clsx(surface.card, surface.tonePlay, dict.term, styles.card)}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="ui-eyebrow pt-0.5 text-xs text-[var(--color-magenta)]">{slug}</span>
                          <span aria-hidden="true" className={styles.arrow}>
                            <ArrowRight size={14} />
                          </span>
                        </div>
                        <h2
                          className={clsx(
                            styles.title,
                            "mt-4 text-xl uppercase leading-[1.15] tracking-tight text-[var(--color-fg-0)] break-words md:text-2xl",
                          )}
                        >
                          {t(meta.titleKey)}
                        </h2>
                        <p className="mt-3 text-sm text-[var(--color-fg-1)]">
                          {t(`play.${slug}.indexCardDescription`)}
                        </p>
                        {meta.cardImage ? (
                          <div aria-hidden="true" className={styles.cardImage}>
                            <Image
                              src={meta.cardImage.src}
                              alt=""
                              width={meta.cardImage.width}
                              height={meta.cardImage.height}
                              sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                            />
                          </div>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
