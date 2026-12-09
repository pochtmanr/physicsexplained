"use client";

import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import styles from "@/components/cookie-consent.module.css";
import { OPEN_EVENT, openConsentSettings, readConsent, subscribeConsent, writeConsent } from "@/lib/consent";

// "pending" on the server and during hydration, so nothing renders until the
// stored choice is known.
const getServerSnapshot = () => "pending" as const;
const getClientSnapshot = () => readConsent() ?? ("unset" as const);

function GoogleAnalytics({ gaId }: { gaId: string }) {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
      </Script>
    </>
  );
}

export function CookieConsent({ gaId }: { gaId: string }) {
  const t = useTranslations("common.cookieConsent");
  const choice = useSyncExternalStore(subscribeConsent, getClientSnapshot, getServerSnapshot);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const decide = (value: "granted" | "denied") => {
    setReopened(false);
    writeConsent(value);
  };

  return (
    <>
      {choice === "granted" ? <GoogleAnalytics gaId={gaId} /> : null}
      {choice === "unset" || reopened ? (
        <section className={styles.banner} aria-label={t("label")}>
          <p className={styles.body}>
            {t("body")} <Link href="/cookies">{t("policy")}</Link>
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.button} onClick={() => decide("denied")}>
              {t("decline")}
            </button>
            <button type="button" className={styles.button} onClick={() => decide("granted")}>
              {t("accept")}
            </button>
          </div>
        </section>
      ) : null}
    </>
  );
}

export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={openConsentSettings}>
      {label}
    </button>
  );
}
