import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EQUATIONS } from "@/lib/content/equations";
import { getEquationSummariesForLocale } from "@/lib/problems/equation-strings";
import { PAGE_SHELL } from "@/lib/layout";
import { PageHero } from "@/components/layout/page-hero";
import { Sigma } from "@/components/ui/icons";
import { EquationGrid } from "@/components/equations/equation-grid";
import surface from "@/components/sections/surface.module.css";
import { SITE } from "@/lib/seo/config";
import { defaultLocale } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { buildCollectionPageJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";
// Only pages that show maths load KaTeX's stylesheet.
import "katex/dist/katex.min.css";

export const dynamic = "force-static";

// The equation reference is English-only, so other locales canonicalise here.
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: defaultLocale, namespace: "common.pages.equations" });
  return buildPageMetadata({
    path: "/equations",
    locale: defaultLocale,
    title: t("metaTitle"),
    absoluteTitle: true,
    description: t("metaDescription"),
    realLocales: [defaultLocale],
    markdownUrl: `${SITE.buildUrl("/equations")}.md`,
  });
}

interface PageProps { params: Promise<{ locale: string }>; }

export default async function EquationsIndex({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common.pages.equations");
  // One read for the whole index, not one per equation.
  const summaries = await getEquationSummariesForLocale(locale, EQUATIONS.map((e) => e.slug));
  const items = EQUATIONS.map((e) => {
    const s = summaries.get(e.slug);
    return { ...e, name: s?.name ?? e.slug, blurb: s?.whatItSolves ?? "" };
  });

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd
        data={buildCollectionPageJsonLd({
          url: SITE.localizedUrl("/equations", locale),
          name: "Equations",
          description:
            "Every equation on the site — what it solves, when to use it, and the mistakes to avoid.",
          items: items.map((e) => ({
            name: e.name,
            url: SITE.buildUrl(`/equations/${e.slug}`),
          })),
        })}
      />
      <PageHero icon={Sigma}
        title={t("title")}
        intro={t("subtitle")}
        meta={t("stats", { count: items.length })}
      />

      <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
        <div className={clsx(surface.shell, "p-2 md:p-4")}>
          <div className={clsx(surface.tray, "p-2 md:p-3")}>
            <EquationGrid
              items={items.map((e) => ({
                slug: e.slug,
                name: e.name,
                blurb: e.blurb,
                latex: e.latex,
              }))}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
