import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PlaygroundShell } from "../../_components/playground-shell";
import { PlaygroundLoader } from "./playground-loader";
import { locales } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { PLAYGROUND_PAGES, textIn } from "@/lib/content/playground-pages";
// Not playground-meta.ts: a server page that reaches its imports puts all the
// simulations in this page's own bundle, instead of one in a chunk of its own.
import { PLAYGROUND_LIST, getPlaygroundInfo } from "@/lib/content/playgrounds";

export function generateStaticParams() {
  return locales.flatMap((locale) => PLAYGROUND_LIST.map(({ slug }) => ({ locale, slug })));
}

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const info = getPlaygroundInfo(slug);
  const page = PLAYGROUND_PAGES[slug];
  if (!info || !page) return {};
  const t = await getTranslations({ locale });
  return {
    // The canonical address is the description page, which has the text to
    // rank; its share image comes along.
    ...buildPageMetadata({
      path: `/play/${slug}`,
      locale,
      title: t(`play.${slug}.title`),
      description: textIn(page.seoDescription, locale),
      defaultImage: false,
    }),
    robots: { index: false, follow: true },
  };
}

/** The simulation, filling the window under the navigation. */
export default async function RunPlaygroundPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const info = getPlaygroundInfo(slug);
  if (!info) notFound();
  const t = await getTranslations({ locale });

  return (
    <PlaygroundShell title={t(`play.${slug}.title`)}>
      <PlaygroundLoader slug={slug} />
    </PlaygroundShell>
  );
}
