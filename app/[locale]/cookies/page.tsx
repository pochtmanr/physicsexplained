import { Fragment } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { LegalPage, LEGAL_TABLE as T } from "@/components/layout/legal-page";
import { ConsentStatus } from "@/components/legal/consent-status";
import { EyeOff, Prohibit, Settings, ShieldCheck } from "@/components/ui/icons";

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

type StoreType = "cookie" | "localStorage" | "sessionStorage";

/** Everything the site keeps in the browser. Names are literal, so they are not translated. */
const INVENTORY: { group: "necessary" | "analytics"; rows: { key: string; name: string; type: StoreType; by: "us" | "google" }[] }[] = [
  {
    group: "necessary",
    rows: [
      { key: "supabase", name: "sb-*", type: "cookie", by: "us" },
      { key: "locale", name: "NEXT_LOCALE", type: "cookie", by: "us" },
      { key: "appMenu", name: "app-menu", type: "cookie", by: "us" },
      { key: "theme", name: "physics-theme", type: "localStorage", by: "us" },
      { key: "consent", name: "physics-cookie-consent", type: "localStorage", by: "us" },
      { key: "recent", name: "physics-recent-topics", type: "localStorage", by: "us" },
      { key: "problem", name: "physics:problem:<id>", type: "localStorage", by: "us" },
      { key: "panels", name: "app.chatsCollapsed, play.*.infoOpen", type: "localStorage", by: "us" },
      { key: "pendingSave", name: "physics-pending-save, physics-pending-rating", type: "sessionStorage", by: "us" },
    ],
  },
  {
    group: "analytics",
    rows: [
      { key: "ga", name: "_ga", type: "cookie", by: "google" },
      { key: "gaSession", name: "_ga_<id>", type: "cookie", by: "google" },
    ],
  },
];

const BROWSERS = ["chrome", "firefox", "safari", "edge"] as const;

export default async function CookiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal.cookies");
  const consentMounted = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

  return (
    <LegalPage
      doc="cookies"
      title={t("title")}
      intro={t("intro")}
      highlights={[
        { icon: EyeOff, title: t("highlights.off.title"), body: t("highlights.off.body") },
        { icon: Prohibit, title: t("highlights.noAds.title"), body: t("highlights.noAds.body") },
        { icon: Settings, title: t("highlights.change.title"), body: t("highlights.change.body") },
        { icon: ShieldCheck, title: t("highlights.few.title"), body: t("highlights.few.body") },
      ]}
      lead={consentMounted ? <ConsentStatus /> : undefined}
      sections={[
        { id: "how-we-use-cookies", title: t("shortVersion.title"), content: <p>{t("shortVersion.body")}</p> },
        {
          id: "everything-we-store",
          title: t("inventory.title"),
          content: (
            <>
              <div className={T.wrap}>
                <div className={T.card}>
                  <table className={`${T.table} min-w-[46rem]`}>
                    <thead>
                      <tr>
                        <th scope="col" className={T.th}>{t("inventory.headers.name")}</th>
                        <th scope="col" className={T.th}>{t("inventory.headers.type")}</th>
                        <th scope="col" className={T.th}>{t("inventory.headers.purpose")}</th>
                        <th scope="col" className={T.th}>{t("inventory.headers.duration")}</th>
                        <th scope="col" className={T.th}>{t("inventory.headers.provider")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INVENTORY.map(({ group, rows }) => (
                        <Fragment key={group}>
                          <tr className={T.group}>
                            <th scope="colgroup" colSpan={5} className="px-4 py-2 text-start text-xs font-semibold text-[var(--color-fg-0)]">
                              {t(`inventory.groups.${group}`)}
                            </th>
                          </tr>
                          {rows.map((row) => (
                            <tr key={row.key} className={T.row}>
                              <th scope="row" className={`${T.td} text-start font-normal`}>
                                <code className={T.code} dir="ltr">{row.name}</code>
                              </th>
                              <td className={`${T.td} whitespace-nowrap`}>{t(`inventory.types.${row.type}`)}</td>
                              <td className={T.td}>{t(`inventory.rows.${row.key}.purpose`)}</td>
                              <td className={`${T.td} whitespace-nowrap`}>{t(`inventory.rows.${row.key}.duration`)}</td>
                              <td className={`${T.td} whitespace-nowrap`}>{t(`inventory.${row.by}`)}</td>
                            </tr>
                          ))}
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>{t("inventory.note")}</p>
            </>
          ),
        },
        { id: "analytics", title: t("analytics.title"), content: <p>{t("analytics.body")}</p> },
        { id: "third-parties", title: t("thirdPartyCookies.title"), content: <p>{t("thirdPartyCookies.body")}</p> },
        {
          id: "clearing",
          title: t("howToClear.title"),
          content: (
            <>
              <p>{t("howToClear.intro")}</p>
              <div className="not-prose grid gap-2 sm:grid-cols-2">
                {BROWSERS.map((b) => {
                  const [name, ...steps] = t(`howToClear.${b}`).split(": ");
                  return (
                    <div
                      key={b}
                      className="rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] p-4"
                    >
                      <div className="text-sm font-semibold text-[var(--color-fg-0)]">{name}</div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-fg-2)]">{steps.join(": ")}</p>
                    </div>
                  );
                })}
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
