"use client";

import { ArrowRight } from "@/components/ui/icons";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useTranslations } from "next-intl";
import clsx from "clsx";
import {
  signupForBranchUpdates,
  type SignupResult,
} from "@/app/actions/email-signup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";

interface EmailSignupProps {
  branchSlug: string;
  className?: string;
}

function SubmitButton() {
  const t = useTranslations("home.emailSignup");
  const { pending } = useFormStatus();
  return (
    <Button variant="secondary" size="cta" type="submit" disabled={pending}>
      {pending ? null : <ArrowRight size={16} aria-hidden="true" className="rtl:-scale-x-100" />}
      {pending ? t("submitting") : t("submit")}
    </Button>
  );
}

export function EmailSignup({ branchSlug, className }: EmailSignupProps) {
  const t = useTranslations("home.emailSignup");
  const [state, formAction] = useActionState<SignupResult | null, FormData>(
    signupForBranchUpdates,
    null,
  );

  return (
    <div className={clsx("max-w-md", className)}>
      <div className="ui-eyebrow text-xs text-[var(--color-cyan-dim)]">
        {t("eyebrow")}
      </div>
      <p className="mt-3 text-sm text-[var(--color-fg-1)]">{t("body")}</p>
      <form action={formAction} className="mt-6 flex flex-col gap-3">
        <input type="hidden" name="branchSlug" value={branchSlug} />
        {/* Honeypot: hidden from real users; trips naive bots. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute start-[-9999px] h-0 w-0 opacity-0"
        />
        <div className="flex flex-col gap-3 md:flex-row">
          <Input
            type="email"
            name="email"
            required
            autoComplete="email"
            aria-label={t("placeholder")}
            placeholder={t("placeholder")}
            className="min-w-0 flex-1"
          />
          <SubmitButton />
        </div>
        <TurnstileWidget />
      </form>
      {state && (
        <div
          role="status"
          className={clsx(
            "mt-4 ui-eyebrow text-xs ",
            state.ok ? "text-[var(--color-mint)]" : "text-[var(--color-magenta)]",
          )}
        >
          {state.message}
        </div>
      )}
    </div>
  );
}
