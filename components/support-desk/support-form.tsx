"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { ArrowRight } from "@/components/ui/icons";
import { SUPPORT_CATEGORIES, type SupportCategory } from "@/lib/support/validate";

/** The form's words, passed from the page: the `support` messages are read on the server only. */
export interface SupportFormLabels {
  category: string;
  categories: Record<SupportCategory, string>;
  email: string;
  emailHint: string;
  name: string;
  namePlaceholder: string;
  message: string;
  messagePlaceholder: string;
  send: string;
  sending: string;
  result: {
    /** Holds `{number}` where the ticket number goes. */
    sent: string;
    invalid: string;
    captcha: string;
    rateLimited: string;
    error: string;
  };
}

type Failure = "invalid" | "captcha" | "rateLimited" | "error";
type State = { phase: "idle" | "sending" } | { phase: "sent"; number: string } | { phase: "failed"; code: Failure };

const FAILURES: Record<string, Failure> = { BAD_REQUEST: "invalid", CAPTCHA: "captcha", RATE_LIMITED: "rateLimited" };

/** Cloudflare's widget, as far as this form uses it: a spent token needs a new one. */
function resetCaptcha() {
  (window as unknown as { turnstile?: { reset?: () => void } }).turnstile?.reset?.();
}

/**
 * The support form: category, email, optional name and message, posted as
 * JSON to /api/support. On success it shows the ticket number.
 * `?category=billing` in the address preselects a category.
 */
export function SupportForm({ labels, locale, className }: { labels: SupportFormLabels; locale: string; className?: string }) {
  const id = useId();
  const [state, setState] = useState<State>({ phase: "idle" });
  const [category, setCategory] = useState<SupportCategory>("billing");
  // One id per message, so a retry after a lost answer does not open a second ticket.
  const requestId = useRef<string | null>(null);

  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("category");
    if (asked && (SUPPORT_CATEGORIES as readonly string[]).includes(asked)) setCategory(asked as SupportCategory);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "");
    requestId.current ??= crypto.randomUUID();
    setState({ phase: "sending" });

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          category,
          email: field("email"),
          name: field("name"),
          message: field("message"),
          locale,
          source: "web",
          page_url: window.location.href.slice(0, 500),
          client_request_id: requestId.current,
          turnstile_token: field("cf-turnstile-response"),
          website: field("website"),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; number?: string; error?: string };
      if (res.ok && body.ok && body.number) {
        requestId.current = null;
        form.reset();
        resetCaptcha();
        setState({ phase: "sent", number: body.number });
        return;
      }
      resetCaptcha();
      setState({ phase: "failed", code: FAILURES[body.error ?? ""] ?? "error" });
    } catch {
      resetCaptcha();
      setState({ phase: "failed", code: "error" });
    }
  }

  const sending = state.phase === "sending";
  const [beforeNumber, afterNumber = ""] = labels.result.sent.split("{number}");

  return (
    <form onSubmit={submit} className={clsx("flex flex-col gap-5", className)}>
      {/* Honeypot: hidden from real users; bots that fill every field trip it. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute start-[-9999px] h-0 w-0 opacity-0"
      />
      <Field label={labels.category} htmlFor={`${id}-category`}>
        <Select
          id={`${id}-category`}
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as SupportCategory)}
        >
          {SUPPORT_CATEGORIES.map((key) => (
            <option key={key} value={key}>
              {labels.categories[key]}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={labels.email} htmlFor={`${id}-email`} hint={labels.emailHint}>
          <Input
            id={`${id}-email`}
            type="email"
            name="email"
            required
            maxLength={320}
            autoComplete="email"
            placeholder="you@example.com"
            dir="ltr"
          />
        </Field>
        <Field label={labels.name} htmlFor={`${id}-name`}>
          <Input
            id={`${id}-name`}
            type="text"
            name="name"
            maxLength={200}
            autoComplete="name"
            placeholder={labels.namePlaceholder}
          />
        </Field>
      </div>
      <Field label={labels.message} htmlFor={`${id}-message`}>
        <Textarea
          id={`${id}-message`}
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={7}
          placeholder={labels.messagePlaceholder}
        />
      </Field>
      <TurnstileWidget />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Button variant="primary" size="cta-row" type="submit" disabled={sending} className="shrink-0">
          {sending ? (
            labels.sending
          ) : (
            <>
              <span>{labels.send}</span>
              <ArrowRight aria-hidden="true" size={15} className="rtl:-scale-x-100" />
            </>
          )}
        </Button>
        <div role="status" aria-live="polite" className="min-w-0 text-sm">
          {state.phase === "sent" ? (
            <p className="text-[var(--color-mint)]">
              {beforeNumber}
              <bdi dir="ltr" className="font-mono font-semibold">
                {state.number}
              </bdi>
              {afterNumber}
            </p>
          ) : state.phase === "failed" ? (
            <p className="text-[var(--color-magenta)]">{labels.result[state.code]}</p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
