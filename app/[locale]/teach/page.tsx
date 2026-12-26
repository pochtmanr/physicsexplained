import type { Metadata } from "next";
import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { GraduationCap } from "@/components/ui/icons";
import { SectionShell } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

/** The article the page's examples open. */
const EXAMPLE = "/classical-mechanics/the-simple-pendulum";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "common.pages.teach" });
  return buildPageMetadata({
    path: "/teach",
    locale,
    title: t("title"),
    description: t("description"),
  });
}

const PROSE = "prose prose-invert max-w-none text-[var(--color-fg-0)] [&>p]:max-w-[68ch]";
const CARD = clsx(surface.card, "px-5 py-6 md:px-8 md:py-8");

/** How to use the site in a classroom: slides, handouts, assistants. */
export default async function TeachPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common.pages.teach");
  const tConnect = await getTranslations("common.pages.connect");

  return (
    <main className="pb-6 md:pb-10">
      <PageHero icon={GraduationCap} title={t("title")} intro={t("intro")} />

      <SectionShell title={t("present.title")}>
        <div className={CARD}>
          <div className={PROSE}>
            <p>{t("present.p1")}</p>
            <p>{t("present.p2")}</p>
          </div>
          <Link
            href={`/present${EXAMPLE}`}
            className={buttonVariants({ variant: "primary", size: "sm", className: "mt-6" })}
          >
            {t("present.try")}
          </Link>
        </div>
      </SectionShell>

      <SectionShell title={t("handout.title")}>
        <div className={CARD}>
          <div className={PROSE}>
            <p>{t("handout.p1")}</p>
            <p>{t("handout.p2")}</p>
          </div>
          <Link
            href={`/handout${EXAMPLE}`}
            className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-6" })}
          >
            {t("handout.try")}
          </Link>
        </div>
      </SectionShell>

      <SectionShell title={t("ai.title")}>
        <div className={CARD}>
          <div className={PROSE}>
            <p>{t("ai.p1")}</p>
            <p>{t("ai.p2")}</p>
          </div>
        </div>
      </SectionShell>

      <SectionShell title={t("mcp.title")}>
        <div className={CARD}>
          <div className={PROSE}>
            <p>{t("mcp.p1")}</p>
          </div>
          <p
            dir="ltr"
            className="my-5 w-fit max-w-full overflow-x-auto rounded-[var(--radius-tile)] border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] px-4 py-3 font-mono text-sm text-[var(--color-fg-0)] select-all"
          >
            {SITE.buildUrl("/api/mcp")}
          </p>
          <div className={PROSE}>
            <p>{t("mcp.p2")}</p>
            <p>{t("mcp.p3")}</p>
            <p>
              {t("mcp.more")} <Link href="/connect">{tConnect("title")}</Link>
            </p>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
