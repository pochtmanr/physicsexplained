import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { LegalPage, LEGAL_LIST, LEGAL_TABLE as T } from "@/components/layout/legal-page";
import { ChartSpline, Prohibit, ShieldCheck, UserMinus } from "@/components/ui/icons";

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

const DATA_ROWS = [
  "account",
  "ask",
  "practice",
  "saved",
  "profile",
  "billing",
  "contact",
  "support",
  "demand",
  "connector",
  "newsletter",
  "analytics",
  "logs",
] as const;

const PROCESSORS = ["supabase", "azure", "anthropic", "openai", "google", "revolut", "apple", "email"] as const;

const RIGHTS = ["access", "correct", "erase", "restrict", "portability", "withdraw"] as const;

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
      intro={t("intro")}
      highlights={[
        { icon: Prohibit, title: t("highlights.noSale.title"), body: t("highlights.noSale.body") },
        { icon: ChartSpline, title: t("highlights.consent.title"), body: t("highlights.consent.body") },
        { icon: UserMinus, title: t("highlights.delete.title"), body: t("highlights.delete.body") },
        { icon: ShieldCheck, title: t("highlights.rights.title"), body: t("highlights.rights.body") },
      ]}
      sections={[
        { id: "who-we-are", title: t("whoWeAre.title"), content: <p>{t("whoWeAre.body")}</p> },
        {
          id: "what-we-collect",
          title: t("data.title"),
          content: (
            <>
              <p>{t("data.intro")}</p>
              <div className={T.wrap}>
                <div className={T.card}>
                  <table className={`${T.table} min-w-[44rem]`}>
                    <thead>
                      <tr>
                        <th scope="col" className={`${T.th} w-[34%]`}>{t("data.headers.what")}</th>
                        <th scope="col" className={T.th}>{t("data.headers.why")}</th>
                        <th scope="col" className={T.th}>{t("data.headers.basis")}</th>
                        <th scope="col" className={T.th}>{t("data.headers.kept")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DATA_ROWS.map((row) => (
                        <tr key={row} className={T.row}>
                          <th scope="row" className={`${T.td} text-start font-normal text-[var(--color-fg-0)]`}>
                            {t(`data.rows.${row}.what`)}
                          </th>
                          <td className={T.td}>{t(`data.rows.${row}.why`)}</td>
                          <td className={T.td}>
                            <span className="whitespace-nowrap rounded-full bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] px-2 py-0.5 text-xs text-[var(--color-fg-1)]">
                              {t(`data.rows.${row}.basis`)}
                            </span>
                          </td>
                          <td className={T.td}>{t(`data.rows.${row}.kept`)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ),
        },
        { id: "what-we-do-not-do", title: t("notCollected.title"), content: <p>{t("notCollected.body")}</p> },
        {
          id: "processors",
          title: t("processors.title"),
          content: (
            <>
              <p>{t("processors.intro")}</p>
              <div className={T.wrap}>
                <div className={T.card}>
                  <table className={`${T.table} min-w-[36rem]`}>
                    <thead>
                      <tr>
                        <th scope="col" className={T.th}>{t("processors.headers.name")}</th>
                        <th scope="col" className={T.th}>{t("processors.headers.role")}</th>
                        <th scope="col" className={T.th}>{t("processors.headers.data")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PROCESSORS.map((row) => (
                        <tr key={row} className={T.row}>
                          <th scope="row" className={`${T.td} whitespace-nowrap text-start font-medium text-[var(--color-fg-0)]`}>
                            {t(`processors.rows.${row}.name`)}
                          </th>
                          <td className={T.td}>{t(`processors.rows.${row}.role`)}</td>
                          <td className={T.td}>{t(`processors.rows.${row}.data`)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>{t("processors.aiNote")}</p>
            </>
          ),
        },
        { id: "transfers", title: t("transfers.title"), content: <p>{t("transfers.body")}</p> },
        { id: "deleting-your-account", title: t("retention.title"), content: <p>{t("retention.body")}</p> },
        {
          id: "your-rights",
          title: t("rights.title"),
          content: (
            <>
              <p>{t("rights.intro")}</p>
              <ul className={LEGAL_LIST}>
                {RIGHTS.map((key) => (
                  <li key={key}>{t(`rights.items.${key}`)}</li>
                ))}
              </ul>
              <p>{t("rights.contact")}</p>
            </>
          ),
        },
        { id: "children", title: t("children.title"), content: <p>{t("children.body")}</p> },
        { id: "security", title: t("security.title"), content: <p>{t("security.body")}</p> },
        { id: "changes", title: t("changes.title"), content: <p>{t("changes.body")}</p> },
      ]}
    />
  );
}
