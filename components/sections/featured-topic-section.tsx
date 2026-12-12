import { Link } from "@/i18n/navigation";
import { BookOpen } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PendulumScene } from "@/components/physics/pendulum-scene";
import { buttonVariants } from "@/components/ui/button";
import { PAGE_SHELL } from "@/lib/layout";
import { SECTION_TAG, SECTION_TITLE } from "./section-shell";
import surface from "./surface.module.css";

export async function FeaturedTopicSection() {
  const t = await getTranslations("home.featured");

  return (
    <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
      <div className={`${surface.shell} p-2 md:p-4`}>
        <div className="grid grid-cols-1 gap-2 md:gap-4 lg:grid-cols-[1fr_1.1fr]">
          <div className="px-4 pt-9 pb-7 md:px-8 md:pt-12 md:pb-10 lg:self-center">
            <div className={SECTION_TAG}>{t("tag")}</div>
            <h2 className={`${SECTION_TITLE} uppercase`}>{t("title")}</h2>
            <div className="text-sm md:text-base text-[var(--color-fg-1)] mt-6 space-y-4">
              <p>{t("body1")}</p>
              <p>{t("body2")}</p>
            </div>
            <div className="mt-8 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
              {t("meta")}
            </div>
            <Link
              href="/classical-mechanics/pendulum"
              className={buttonVariants({ variant: "ghost", size: "cta-row", className: "nav-link mt-8" })}
            >
              <BookOpen aria-hidden="true" size={14} strokeWidth={1.6} />
              {t("cta")}
            </Link>
          </div>
          <div className={`${surface.well} flex min-h-[260px] items-center justify-center p-4 md:p-8`}>
            <PendulumScene theta0={0.35} length={1.2} />
          </div>
        </div>
      </div>
    </section>
  );
}
