import { BookOpen } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { PendulumScene } from "@/components/physics/pendulum-scene";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { PAGE_SHELL } from "@/lib/layout";
import styles from "./featured-topic.module.css";
import { AsciiArtBg } from "./physics-ask-bg/ascii-art-bg";
import { SECTION_TAG, SECTION_TITLE } from "./section-shell";
import surface from "./surface.module.css";

const ARTICLE = "/classical-mechanics/the-simple-pendulum";

export async function FeaturedTopicSection() {
  const t = await getTranslations("home.featured");

  return (
    <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
      <div className={`${surface.shell} p-2 md:p-4`}>
        <div className="grid grid-cols-1 gap-2 md:gap-3 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <div data-theme="dark" className={styles.copyCard}>
            <div className={styles.picture}>
              {/* The picture is wider than the card and cropped to fill it, hence the widths over 100vw. */}
              <AsciiArtBg
                src="/images/landing/ascii-pendulum.avif"
                align="center"
                sizes="(min-width: 1024px) 85vw, (min-width: 768px) 160vw, 300vw"
              />
            </div>
            <div className={styles.copy}>
              <div className={SECTION_TAG}>{t("tag")}</div>
              <h2 className={`${SECTION_TITLE} uppercase`}>{t("title")}</h2>
              <div className="mt-5 space-y-3 text-sm text-[var(--color-fg-1)] md:text-base">
                <p>{t("body1")}</p>
                <p>{t("body2")}</p>
              </div>
              <div className={styles.meta}>{t("meta")}</div>
              <Link
                href={ARTICLE}
                className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link mt-6" })}
              >
                <BookOpen aria-hidden="true" size={14} />
                {t("cta")}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
          <Link
            href={ARTICLE}
            aria-label={t("cta")}
            className={`${surface.card} nav-link flex min-w-0 items-center justify-center p-4`}
          >
            <PendulumScene theta0={0.35} length={1.2} accent="magenta" />
          </Link>
        </div>
      </div>
    </section>
  );
}
