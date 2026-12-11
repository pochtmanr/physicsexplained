"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  subscribeToNewsletter,
  type NewsletterResult,
} from "@/app/actions/newsletter";
import { Button } from "@/components/ui/button";

// The action answers with a code; the wording lives in the locale files.
const MESSAGE_KEY = {
  success: "newsletterSuccess",
  invalid: "newsletterInvalid",
  rateLimited: "newsletterRateLimited",
  error: "newsletterError",
} as const;

export function NewsletterForm() {
  const t = useTranslations("common.footer");
  const [state, formAction, isPending] = useActionState<
    NewsletterResult | null,
    FormData
  >(subscribeToNewsletter, null);

  return (
    <div className="w-full max-w-md">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-[var(--color-fg-3)]">
        {t("newsletterHeading")}
      </p>

      {state?.ok ? (
        <p role="status" className="font-mono text-sm text-[var(--color-mint)]">
          {t(MESSAGE_KEY[state.code])}
        </p>
      ) : (
        <form action={formAction} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder={t("newsletterPlaceholder")}
            aria-label={t("emailLabel")}
            dir="ltr"
            className="min-h-11 min-w-0 flex-1 rounded-[var(--radius-control)] border border-[var(--color-fg-4)] bg-[color-mix(in_srgb,var(--color-fg-4)_22%,transparent)] px-3 font-mono text-xs text-[var(--color-fg-0)] shadow-[var(--shadow-control)] outline-none transition-colors duration-[var(--duration-fast)] placeholder:text-[var(--color-fg-3)] focus:border-[var(--color-cyan)] md:min-h-8 rtl:text-right"
          />
          <Button
            variant="secondary"
            size="cta-row"
            type="submit"
            disabled={isPending}
            className="sm:w-auto"
          >
            <Send aria-hidden="true" className="h-3.5 w-3.5 rtl:-scale-x-100" />
            {isPending ? t("newsletterSubmitting") : t("newsletterSubmit")}
          </Button>
        </form>
      )}

      {state && !state.ok && (
        <p role="alert" className="mt-2 font-mono text-xs text-[var(--color-red)]">
          {t(MESSAGE_KEY[state.code])}
        </p>
      )}
    </div>
  );
}
