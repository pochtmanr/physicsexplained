import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { LegalPage, LEGAL_LIST } from "@/components/layout/legal-page";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal.privacy" });
  return buildPageMetadata({
    path: "/privacy",
    locale,
    title: t("title"),
    description: t("meta.description"),
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal.privacy");

  return (
    <LegalPage
      doc="privacy"
      title={t("title")}
      sections={[
        { title: t("whoWeAre.title"), content: <p>{t("whoWeAre.body")}</p> },
        {
          title: t("whatWeCollect.title"),
          content: (
            <ul className={LEGAL_LIST}>
              <li>{t("whatWeCollect.themePreference")}</li>
              <li>{t("whatWeCollect.analytics")}</li>
              <li>{t("whatWeCollect.contactForm")}</li>
              <li>{t("whatWeCollect.newsletter")}</li>
            </ul>
          ),
        },
        { title: t("whatWeDoNotCollect.title"), content: <p>{t("whatWeDoNotCollect.body")}</p> },
        { title: t("dataStorage.title"), content: <p>{t("dataStorage.body")}</p> },
        {
          title: t("yourRights.title"),
          content: (
            <>
              <p>{t("yourRights.body")}</p>
              <p>{t("yourRights.contact")}</p>
            </>
          ),
        },
        { title: t("changes.title"), content: <p>{t("changes.body")}</p> },
      ]}
    />
  );
}
