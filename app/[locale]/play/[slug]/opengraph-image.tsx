import { getTranslations } from "next-intl/server";
import { getPlaygroundInfo } from "@/lib/content/playgrounds";
import { playgroundOgImage } from "@/lib/seo/og-templates/playground-card";

export const runtime = "edge";
export const alt = "Physics playground";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale });
  return playgroundOgImage({ slug, locale, title: getPlaygroundInfo(slug) ? t(`play.${slug}.title`) : "" });
}
