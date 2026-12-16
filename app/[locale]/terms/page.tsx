import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { LegalPage, LEGAL_LIST } from "@/components/layout/legal-page";
import { BookOpen, RotateCcw, Scale, Sparkles } from "@/components/ui/icons";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal.terms" });
  return buildPageMetadata({
    path: "/terms",
    locale,
    title: t("title"),
    description: t("meta.description"),
  });
}

/** Each section: its message key, its anchor, and the keys of its list items if it is a list. */
const SECTIONS: { key: string; id: string; items?: readonly string[] }[] = [
  { key: "aboutTheSite", id: "about-these-terms" },
  { key: "educationalPurpose", id: "educational-purpose" },
  { key: "accounts", id: "accounts" },
  { key: "plans", id: "paid-plans", items: ["price", "renewal", "apple", "changes", "refunds"] },
  { key: "ask", id: "physics-ask" },
  { key: "userContent", id: "what-you-submit" },
  { key: "intellectualProperty", id: "intellectual-property" },
  { key: "acceptableUse", id: "acceptable-use", items: ["interfere", "scrape", "abuse", "resell"] },
  { key: "termination", id: "suspension" },
  { key: "contentAccuracy", id: "accuracy" },
  { key: "limitationOfLiability", id: "liability" },
  { key: "governingLaw", id: "governing-law" },
  { key: "changes", id: "changes" },
];

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal.terms");

  return (
    <LegalPage
      doc="terms"
      title={t("title")}
      intro={t("intro")}
      highlights={[
        { icon: BookOpen, title: t("highlights.free.title"), body: t("highlights.free.body") },
        { icon: RotateCcw, title: t("highlights.cancel.title"), body: t("highlights.cancel.body") },
        { icon: Sparkles, title: t("highlights.ai.title"), body: t("highlights.ai.body") },
        { icon: Scale, title: t("highlights.law.title"), body: t("highlights.law.body") },
      ]}
      sections={SECTIONS.map(({ key, id, items }) => ({
        id,
        title: t(`${key}.title`),
        content: items ? (
          <ul className={LEGAL_LIST}>
            {items.map((item) => (
              <li key={item}>{t(`${key}.items.${item}`)}</li>
            ))}
          </ul>
        ) : (
          <p>{t(`${key}.body`)}</p>
        ),
      }))}
    />
  );
}
