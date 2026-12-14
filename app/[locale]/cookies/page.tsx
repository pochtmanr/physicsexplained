import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import clsx from "clsx";
import { LegalPage, LEGAL_LIST } from "@/components/layout/legal-page";
import surface from "@/components/sections/surface.module.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal.cookies" });
  return buildPageMetadata({
    path: "/cookies",
    locale,
    title: t("title"),
    description: t("meta.description"),
  });
}

const TH =
  "px-4 py-3 text-start font-mono text-xs font-normal uppercase tracking-wider text-[var(--color-fg-3)]";
const TD = "px-4 py-3 align-top";
const ROW_BORDER = "border-t border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";

export default async function CookiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal.cookies");
  const tItems = await getTranslations("legal.cookies.localStorageItems");

  const rows = ["physicsTheme", "cookieConsent"] as const;

  return (
    <LegalPage
      doc="cookies"
      title={t("title")}
      sections={[
        { title: t("shortVersion.title"), content: <p>{t("shortVersion.body")}</p> },
        { title: t("ownCookies.title"), content: <p>{t("ownCookies.body")}</p> },
        {
          title: tItems("title"),
          content: (
            <>
              <div className={clsx(surface.tray, "not-prose my-6 p-1.5 md:p-2")}>
                <div className={clsx(surface.card, "overflow-x-auto")}>
                  <table className="w-full min-w-[34rem] text-sm text-[var(--color-fg-1)]">
                    <thead>
                      <tr>
                        <th scope="col" className={TH}>{tItems("tableHeaders.key")}</th>
                        <th scope="col" className={TH}>{tItems("tableHeaders.purpose")}</th>
                        <th scope="col" className={TH}>{tItems("tableHeaders.values")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => (
                        <tr key={row} className={ROW_BORDER}>
                          <td className={TD}>
                            <code className="font-mono text-sm whitespace-nowrap text-[var(--color-cyan)]">
                              {tItems(`${row}.key`)}
                            </code>
                          </td>
                          <td className={TD}>{tItems(`${row}.purpose`)}</td>
                          <td className={TD}>
                            <code className="font-mono text-sm text-[var(--color-fg-0)]">
                              {tItems(`${row}.values`)}
                            </code>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>{tItems("note")}</p>
            </>
          ),
        },
        { title: t("analytics.title"), content: <p>{t("analytics.body")}</p> },
        { title: t("thirdPartyCookies.title"), content: <p>{t("thirdPartyCookies.body")}</p> },
        {
          title: t("howToClear.title"),
          content: (
            <>
              <p>{t("howToClear.intro")}</p>
              <ul className={LEGAL_LIST}>
                <li>{t("howToClear.chrome")}</li>
                <li>{t("howToClear.firefox")}</li>
                <li>{t("howToClear.safari")}</li>
                <li>{t("howToClear.devConsole")}</li>
              </ul>
            </>
          ),
        },
      ]}
    />
  );
}
