import { renderCard } from "@/lib/seo/og-templates/shared";
import { defaultLocale } from "@/i18n/config";
import en from "@/messages/en/common.json";
import he from "@/messages/he/common.json";

export const runtime = "edge";
export const alt = "Physics.explained connector for Claude and ChatGPT";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The page's own title (`common.pages.connect.title`), by locale. */
const TITLES: Record<string, string> = {
  en: en.pages.connect.title,
  he: he.pages.connect.title,
};

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return renderCard({
    locale,
    eyebrow: "§ Connector",
    title: TITLES[locale] ?? TITLES[defaultLocale],
  });
}
