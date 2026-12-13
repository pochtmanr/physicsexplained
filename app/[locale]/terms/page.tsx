import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { LegalPage } from "@/components/layout/legal-page";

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

const SECTIONS = [
  "aboutTheSite",
  "educationalPurpose",
  "contentAccuracy",
  "openSourceLicence",
  "acceptableUse",
  "limitationOfLiability",
  "governingLaw",
  "changes",
] as const;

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
      sections={SECTIONS.map((key) => ({
        title: t(`${key}.title`),
        content: <p>{t(`${key}.body`)}</p>,
      }))}
    />
  );
}
