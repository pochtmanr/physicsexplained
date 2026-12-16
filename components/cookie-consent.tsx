"use client";

import Script from "next/script";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { ChevronDown, Cookie, Lock } from "@/components/ui/icons";
import styles from "@/components/cookie-consent.module.css";
import {
  OPEN_EVENT,
  openConsentSettings,
  readConsent,
  subscribeConsent,
  writeConsent,
  type ConsentChoice,
} from "@/lib/consent";

// "pending" on the server and during hydration, so nothing renders until the
// stored choice is known.
const getServerSnapshot = () => "pending" as const;
const getClientSnapshot = () => readConsent() ?? ("unset" as const);

/** What each category stores. Names, not prose: they read the same in every language. */
const NECESSARY_ITEMS = ["sb-*", "NEXT_LOCALE", "app-menu", "physics-theme", "physics-cookie-consent"];
const ANALYTICS_ITEMS = ["_ga", "_ga_<id>"];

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

/** The current analytics choice, for the banner, the dialog and the Cookie Policy page. */
export function useConsentChoice() {
  return useSyncExternalStore(subscribeConsent, getClientSnapshot, getServerSnapshot);
}

export function CookieConsent({ gaId }: { gaId: string }) {
  const t = useTranslations("common.cookieConsent");
  const choice = useConsentChoice();
  const [prefsOpen, setPrefsOpen] = useState(false);

  useEffect(() => {
    const open = () => setPrefsOpen(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const decide = (value: ConsentChoice) => {
    setPrefsOpen(false);
    writeConsent(value);
  };

  return (
    <>
      {choice === "granted" ? <GoogleAnalytics gaId={gaId} /> : null}
      {choice === "unset" && !prefsOpen ? (
        <section className={styles.banner} aria-label={t("label")}>
          <div className={styles.head}>
            <span className={styles.icon} aria-hidden="true">
              <Cookie size={18} />
            </span>
            <h2 className={styles.title}>{t("title")}</h2>
          </div>
          <p className={styles.body}>
            {t("body")}{" "}
            <Link href="/cookies" className={styles.link}>
              {t("policy")}
            </Link>
          </p>
          <div className={styles.actions}>
            {/* Reject and accept carry the same weight: neither choice is nudged. */}
            <Button variant="ink" size="sm" onClick={() => decide("denied")}>
              {t("reject")}
            </Button>
            <Button variant="ink" size="sm" onClick={() => decide("granted")}>
              {t("accept")}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setPrefsOpen(true)} className={styles.customize}>
              {t("customize")}
            </Button>
          </div>
        </section>
      ) : null}
      <ConsentPreferences
        key={prefsOpen ? "open" : "closed"}
        open={prefsOpen}
        initial={choice === "granted"}
        onClose={() => setPrefsOpen(false)}
        onDecide={decide}
      />
    </>
  );
}

function ConsentPreferences({
  open,
  initial,
  onClose,
  onDecide,
}: {
  open: boolean;
  initial: boolean;
  onClose: () => void;
  onDecide: (value: ConsentChoice) => void;
}) {
  const t = useTranslations("common.cookieConsent");
  // Remounted each time it opens (see the key below), so it starts from the stored choice.
  const [analytics, setAnalytics] = useState(initial);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      variant="sheet"
      size="md"
      eyebrow={t("prefs.eyebrow")}
      title={t("prefs.title")}
      description={t("prefs.description")}
      closeLabel={t("prefs.close")}
      footer={
        <div className={styles.prefsFooter}>
          <Button variant="ghost" size="sm" onClick={() => onDecide("denied")}>
            {t("reject")}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDecide("granted")}>
            {t("accept")}
          </Button>
          <Button variant="primary" size="sm" onClick={() => onDecide(analytics ? "granted" : "denied")}>
            {t("prefs.save")}
          </Button>
        </div>
      }
    >
      <div className={styles.categories}>
        <Category
          title={t("prefs.necessary.title")}
          body={t("prefs.necessary.body")}
          itemsLabel={t("prefs.itemsLabel")}
          items={NECESSARY_ITEMS}
          checked
          locked
          lockedLabel={t("prefs.alwaysOn")}
        />
        <Category
          title={t("prefs.analytics.title")}
          body={t("prefs.analytics.body")}
          itemsLabel={t("prefs.itemsLabel")}
          items={ANALYTICS_ITEMS}
          checked={analytics}
          onChange={setAnalytics}
        />
      </div>
      <p className={styles.prefsNote}>
        {t("prefs.note")}{" "}
        <Link href="/cookies" className={styles.link} onClick={onClose}>
          {t("policy")}
        </Link>
      </p>
    </Dialog>
  );
}

function Category({
  title,
  body,
  itemsLabel,
  items,
  checked,
  locked = false,
  lockedLabel,
  onChange,
}: {
  title: string;
  body: string;
  itemsLabel: string;
  items: string[];
  checked: boolean;
  locked?: boolean;
  lockedLabel?: string;
  onChange?: (value: boolean) => void;
}) {
  const titleId = useId();
  return (
    <div className={styles.category}>
      <div className={styles.categoryHead}>
        <div className="min-w-0">
          <h3 id={titleId} className={styles.categoryTitle}>
            {title}
          </h3>
          <p className={styles.categoryBody}>{body}</p>
        </div>
        {locked ? (
          <span className={styles.locked}>
            <Lock size={12} aria-hidden="true" />
            {lockedLabel}
          </span>
        ) : (
          <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-labelledby={titleId}
            className={styles.switch}
            data-on={checked || undefined}
            onClick={() => onChange?.(!checked)}
          >
            <span className={styles.thumb} aria-hidden="true" />
          </button>
        )}
      </div>
      <details className={styles.items}>
        <summary>
          {itemsLabel}
          <ChevronDown size={12} aria-hidden="true" className={styles.chevron} />
        </summary>
        <ul>
          {items.map((item) => (
            <li key={item}>
              <code>{item}</code>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={openConsentSettings}>
      {label}
    </button>
  );
}
