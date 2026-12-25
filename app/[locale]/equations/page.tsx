import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import katex from "katex";
import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EQUATIONS } from "@/lib/content/equations";
import { getEquationStringsForLocale } from "@/lib/problems/equation-strings";
import { PAGE_SHELL } from "@/lib/layout";
import { PageHero } from "@/components/layout/page-hero";
import { Sigma, ArrowRight } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import dict from "@/components/dictionary/dictionary.module.css";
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

function renderLatex(tex: string): string {
  return katex.renderToString(tex, { throwOnError: false, displayMode: false });
}

export default async function EquationsIndex({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common.pages.equations");
  const items = await Promise.all(EQUATIONS.map(async (e) => {
    const s = await getEquationStringsForLocale(e.slug, locale);
    return { ...e, name: s?.name ?? e.slug, blurb: s?.whatItSolves ?? "" };
  }));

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
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
              {items.map((e, i) => (
                <li key={e.slug}>
                  <Link
                    href={`/equations/${e.slug}`}
                    className={clsx(surface.card, dict.term)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="pt-1 ui-eyebrow text-xs text-[var(--color-cyan-dim)]">
                        EQ.{String(i + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className={dict.arrow}>
                        <ArrowRight size={14} />
                      </span>
                    </div>
                    <div
                      dir="ltr"
                      className="mt-4 overflow-x-auto text-start text-lg text-[var(--color-fg-0)]"
                      dangerouslySetInnerHTML={{ __html: renderLatex(e.latex) }}
                    />
                    <h2
                      className={clsx(
                        dict.title,
                        "mt-3 text-xl uppercase leading-[1.15] tracking-tight text-[var(--color-fg-0)] break-words md:text-2xl",
                      )}
                    >
                      {e.name}
                    </h2>
                    {e.blurb ? (
                      <p className="mt-3 line-clamp-2 text-sm text-[var(--color-fg-1)]">
                        {e.blurb}
                      </p>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
