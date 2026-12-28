import { getTranslations } from "next-intl/server";
import { blogOgImage } from "@/lib/seo/og-templates/blog-card";

export const runtime = "edge";
export const alt = "Physics.explained blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug, locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return blogOgImage({ slug, locale, eyebrow: `§ ${t("title")}` });
}
