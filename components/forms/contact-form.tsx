"use client";

import { useActionState, useId } from "react";
import { useFormStatus } from "react-dom";
import { useTranslations } from "next-intl";
import clsx from "clsx";
import {
  submitContactMessage,
  type ContactResult,
} from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { ArrowRight } from "@/components/ui/icons";

function SubmitButton() {
  const t = useTranslations("common.contactForm");
  const { pending } = useFormStatus();
  return (
    <Button variant="primary" size="cta-row" type="submit" disabled={pending}>
      {pending ? (
        t("sending")
      ) : (
        <>
          <span>{t("send")}</span>
          <ArrowRight aria-hidden="true" size={15} className="rtl:-scale-x-100" />
        </>
      )}
    </Button>
  );
}

export function ContactForm({ className }: { className?: string }) {
  const [state, formAction] = useActionState<ContactResult | null, FormData>(
    submitContactMessage,
    null,
  );
  const id = useId();
  const t = useTranslations("common.contactForm");

  return (
    <form action={formAction} className={clsx("flex flex-col gap-5", className)}>
      {/* Honeypot: hidden from real users; bots that fill every field trip it. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute start-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t("name")} htmlFor={`${id}-name`}>
          <Input
            id={`${id}-name`}
            type="text"
            name="name"
            required
            minLength={2}
            autoComplete="name"
            placeholder={t("namePlaceholder")}
          />
        </Field>
        <Field label={t("email")} htmlFor={`${id}-email`}>
          <Input
            id={`${id}-email`}
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            dir="ltr"
          />
        </Field>
      </div>
      <Field label={t("message")} htmlFor={`${id}-message`}>
        <Textarea
          id={`${id}-message`}
          name="message"
          required
          minLength={10}
          rows={6}
          placeholder={t("messagePlaceholder")}
        />
      </Field>
      <TurnstileWidget />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <SubmitButton />
        {state && (
          <div
            role="status"
            className={clsx(
              "text-sm",
              state.ok ? "text-[var(--color-mint)]" : "text-[var(--color-magenta)]",
            )}
          >
            {t(`result.${state.code}`)}
          </div>
        )}
      </div>
    </form>
  );
}
