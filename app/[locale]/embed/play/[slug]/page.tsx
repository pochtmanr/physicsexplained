import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { EmbedFrame } from "@/components/embed/embed-frame";
import { MoreMessages } from "@/components/i18n/more-messages";
import { locales } from "@/i18n/config";
import { routing } from "@/i18n/routing";
import { SITE } from "@/lib/seo/config";
import { PlaygroundLoader } from "../../../play/[slug]/run/playground-loader";
import { PLAYGROUND_SLUGS, getPlayground } from "../../../play/_components/playground-meta";
import { PlaygroundShell } from "../../../play/_components/playground-shell";

export function generateStaticParams() {
  return locales.flatMap((locale) => PLAYGROUND_SLUGS.map((slug) => ({ locale, slug })));
}

// Only the playgrounds that exist: any other slug is a 404 before a page is rendered.
export const dynamicParams = false;

type Params = Promise<{ locale: string; slug: string }>;

function findPlayground(locale: string, slug: string) {
  if (!(routing.locales as readonly string[]).includes(locale)) return null;
  return PLAYGROUND_SLUGS.includes(slug) ? (getPlayground(slug) ?? null) : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const meta = findPlayground(locale, slug);
  // Here as well as in the page: thrown before any HTML is sent, it is a real 404.
  if (!meta) notFound();
  const t = await getTranslations({ locale });
  return {
    title: t(meta.titleKey),
    // The same playground as /play/<slug>; search engines should keep to that page.
    robots: { index: false, follow: true },
    alternates: { canonical: SITE.localizedUrl(`/play/${slug}`, locale) },
  };
}

/** One playground filling the frame, for a frame in an assistant's chat. */
export default async function EmbedPlaygroundPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const meta = findPlayground(locale, slug);
  if (!meta) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const title = t(meta.titleKey);
  // The playgrounds' text, as the /play layout sends it: the locale layout leaves it out.
  const { play } = await getMessages();

  return (
    <EmbedFrame
      fill
      label={title}
      openHref={SITE.localizedUrl(`/play/${slug}/run`, locale)}
      openLabel={t("common.embed.open")}
    >
      <MoreMessages messages={{ play }}>
        <PlaygroundShell title={title}>
          <PlaygroundLoader slug={slug} />
        </PlaygroundShell>
      </MoreMessages>
    </EmbedFrame>
  );
}
