import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/jsonld";
import { Gamepad2 } from "@/components/ui/icons";
import { locales } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";
import { buildCollectionPageJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { PlayIndex } from "./_components/play-index";
import { playgroundCards } from "./_components/playground-data";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "play" });
  return buildPageMetadata({
    path: "/play",
    locale,
    title: t("indexSeoTitle"),
    description: t("indexSeoDescription"),
  });
}

export default async function PlayIndexPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "play" });
  const cards = await playgroundCards(locale);

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd
        data={buildCollectionPageJsonLd({
          url: SITE.localizedUrl("/play", locale),
          name: t("indexTitle"),
          description: t("indexSeoDescription"),
          items: cards.map((c) => ({ name: c.title, url: SITE.localizedUrl(`/play/${c.slug}`, locale) })),
        })}
      />
      <PageHero icon={Gamepad2} title={t("indexTitle")} intro={t("indexSubtitle")} />
      <PlayIndex cards={cards} />
    </main>
  );
}
