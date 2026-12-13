import type { Metadata } from "next";
import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/jsonld";
import surface from "@/components/sections/surface.module.css";
import { TrainList } from "@/components/train/train-list";
import { locales } from "@/i18n/config";
import { PAGE_SHELL } from "@/lib/layout";
import { SITE } from "@/lib/seo/config";
import { buildCollectionPageJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { getLocalizedTrainGroups } from "@/lib/train/localize";

// Static and public: a signed-in reader's solved marks load in the browser.
export const dynamic = "force-static";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dashboard.trainPage" });
  return buildPageMetadata({
    path: "/train",
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    realLocales: locales,
  });
}

export default async function TrainPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dashboard.trainPage");
  const groups = await getLocalizedTrainGroups(locale);
  const count = groups.reduce((n, g) => n + g.problems.length, 0);

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd
        data={buildCollectionPageJsonLd({
          url: SITE.localizedUrl("/train", locale),
          name: t("metaTitle"),
          description: t("metaDescription"),
          items: groups.flatMap((g) =>
            g.problems.map((p) => ({ name: p.title, url: SITE.buildUrl(p.href) })),
          ),
        })}
      />
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        titleClassName="uppercase"
        intro={t("intro")}
        meta={t("stats", { count, topics: groups.length })}
      />
      <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
        <div className={clsx(surface.shell, "p-2 md:p-4")}>
          <TrainList groups={groups} />
        </div>
      </section>
    </main>
  );
}
