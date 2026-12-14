"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import clsx from "clsx";
import { Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button, buttonVariants } from "@/components/ui/button";
import { LOCALE_LABELS } from "@/components/layout/locale-switcher";
import { locales } from "@/i18n/config";
import { Link, usePathname } from "@/i18n/navigation";
import { openConsentSettings, readConsent, subscribeConsent } from "@/lib/consent";
import { applyTheme, useTheme } from "@/lib/theme";

export const HAIRLINE = "border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";

/** How the site looks and what it may measure. Each control applies at once. */
export function SiteSettings() {
  const t = useTranslations("dashboard.account");
  const theme = useTheme();
  const locale = useLocale();
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null);

  return (
    <dl>
      <SettingRow label={t("theme")} hint={t("themeHint")}>
        <Button active={theme === "dark"} onClick={() => applyTheme("dark")}>
          <Moon size={13} strokeWidth={1.6} aria-hidden="true" />
          {t("dark")}
        </Button>
        <Button active={theme === "light"} onClick={() => applyTheme("light")}>
          <Sun size={13} strokeWidth={1.6} aria-hidden="true" />
          {t("light")}
        </Button>
      </SettingRow>
      <SettingRow label={t("language")} hint={t("languageHint")}>
        {locales.map((l) => (
          <Link
            key={l}
            href={pathname}
            locale={l}
            lang={l}
            hrefLang={l}
            aria-current={l === locale ? "true" : undefined}
            className={buttonVariants({ active: l === locale, className: "nav-link" })}
          >
            {LOCALE_LABELS[l]?.name ?? l}
          </Link>
        ))}
      </SettingRow>
      <SettingRow label={t("analytics")} hint={t("analyticsHint")} last>
        {/* Opens the site's own consent banner, the one place the choice is made. */}
        <Button onClick={openConsentSettings} aria-label={t("analytics")}>
          {consent === "granted" ? t("analyticsOn") : t("analyticsOff")}
        </Button>
      </SettingRow>
    </dl>
  );
}

/** A label with its value or control at the end of the line. Inside a `dl`. */
export function SettingRow({
  label,
  hint,
  children,
  last,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={clsx(
        "flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3",
        !last && clsx("border-b", HAIRLINE),
      )}
    >
      <dt className="shrink-0">
        <span className="block text-sm text-[var(--color-fg-0)]">{label}</span>
        {hint ? <span className="mt-0.5 block text-xs text-[var(--color-fg-3)]">{hint}</span> : null}
      </dt>
      <dd className="flex min-w-0 items-center gap-2 text-sm text-[var(--color-fg-1)]">{children}</dd>
    </div>
  );
}
