"use client";

import { useActionState, useId } from "react";
import { useFormStatus } from "react-dom";
import clsx from "clsx";
import {
  submitContactMessage,
  type ContactResult,
} from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button variant="primary" size="cta-row" type="submit" disabled={pending}>
      {pending ? (
        "Sending…"
      ) : (
        <>
          <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
          <span>Send message</span>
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
        <Field label="Name" htmlFor={`${id}-name`}>
          <Input
            id={`${id}-name`}
            type="text"
            name="name"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Ada Lovelace"
          />
        </Field>
        <Field label="Email" htmlFor={`${id}-email`}>
          <Input
            id={`${id}-email`}
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@domain.com"
          />
        </Field>
      </div>
      <Field label="Message" htmlFor={`${id}-message`}>
        <Textarea
          id={`${id}-message`}
          name="message"
          required
          minLength={10}
          rows={6}
          placeholder="Tell us what's on your mind…"
        />
      </Field>
      <TurnstileWidget />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <SubmitButton />
        {state && (
          <div
            role="status"
            className={clsx(
              "font-mono text-xs uppercase tracking-wider",
              state.ok ? "text-[var(--color-mint)]" : "text-[var(--color-magenta)]",
            )}
          >
            {state.message}
          </div>
        )}
      </div>
    </form>
  );
}
