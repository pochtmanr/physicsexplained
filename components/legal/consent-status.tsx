"use client";

import clsx from "clsx";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "@/components/ui/icons";
import { useConsentChoice } from "@/components/cookie-consent";
import { openConsentSettings } from "@/lib/consent";

/**
 * The visitor's analytics choice as it stands, with the button that opens the
 * cookie settings dialog. Only rendered where the consent dialog is mounted
 * (Google Analytics is configured).
 */
export function ConsentStatus() {
  const t = useTranslations("common.cookieConsent.status");
  const choice = useConsentChoice();
  const state = choice === "granted" ? "on" : choice === "denied" ? "off" : "unset";

  return (
    <div className="not-prose flex flex-wrap items-center justify-between gap-3">
      <p className="flex items-center gap-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
        <span>{t("label")}</span>
        <span
          className={clsx(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
            state === "on" && "bg-[color-mix(in_srgb,var(--color-cyan)_14%,transparent)] text-[var(--color-cyan)]",
            state === "off" && "bg-[color-mix(in_srgb,var(--color-fg-4)_50%,transparent)] text-[var(--color-fg-1)]",
            state === "unset" && "bg-[color-mix(in_srgb,var(--color-amber)_14%,transparent)] text-[var(--color-amber)]",
          )}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          {choice === "pending" ? "…" : t(state)}
        </span>
      </p>
      <Button variant="secondary" size="sm" onClick={openConsentSettings}>
        <SlidersHorizontal size={14} aria-hidden="true" />
        {t("manage")}
      </Button>
    </div>
  );
}
