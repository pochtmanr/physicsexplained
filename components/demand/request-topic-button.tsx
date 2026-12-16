"use client";

import { useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { useLocale, useTranslations } from "next-intl";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/field";
import { Lightbulb, Send } from "@/components/ui/icons";

type Status = "idle" | "sending" | "sent" | "email" | "captcha" | "rateLimited" | "error";

const ERRORS: Record<string, Status> = { BAD_EMAIL: "email", CAPTCHA: "captcha", RATE_LIMITED: "rateLimited" };

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => string };
  }
}

/**
 * "Request this topic": a small button that opens a dialog with an optional
 * email and the Turnstile check, and posts a request to /api/demand.
 * `target` is the site path asked for; without it, the current page's path
 * (the 404 page).
 */
export function RequestTopicButton({ target, className }: { target?: string; className?: string }) {
  const t = useTranslations("common.requestTopic");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const token = useRef("");
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  // The widget mounts with the dialog, after Cloudflare's automatic render
  // has run, so it is rendered explicitly.
  const widget = (el: HTMLDivElement | null) => {
    if (!el || !siteKey || el.childElementCount > 0 || !window.turnstile) return;
    window.turnstile.render(el, {
      sitekey: siteKey,
      theme: "dark",
      size: "flexible",
      callback: (value: string) => (token.current = value),
    });
  };
  const widgetRef = useRef<HTMLDivElement | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const path = window.location.pathname;
    try {
      const res = await fetch("/api/demand", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "request",
          path,
          target: target ?? path,
          locale,
          email: email.trim() || undefined,
          token: token.current,
        }),
      });
      if (res.ok) return setStatus("sent");
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setStatus(ERRORS[body.error ?? ""] ?? "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        className={clsx("self-start", className)}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <Lightbulb size={16} aria-hidden="true" />
        {t("button")}
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("body")}
        closeLabel={t("close")}
        size="sm"
      >
        {status === "sent" ? (
          <p role="status" className="ui-eyebrow text-xs text-[var(--color-mint)]">
            {t("result.sent")}
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4">
            <Field label={t("email")} htmlFor="request-topic-email">
              <Input
                id="request-topic-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("placeholder")}
                maxLength={320}
              />
            </Field>
            {siteKey ? (
              <>
                <Script
                  src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                  strategy="afterInteractive"
                  onReady={() => widget(widgetRef.current)}
                />
                <div
                  ref={(el) => {
                    widgetRef.current = el;
                    widget(el);
                  }}
                />
              </>
            ) : null}
            <Button type="submit" variant="primary" size="cta" disabled={status === "sending"} className="self-start">
              <Send size={16} aria-hidden="true" className="rtl:-scale-x-100" />
              {status === "sending" ? t("sending") : t("submit")}
            </Button>
            {status !== "idle" && status !== "sending" ? (
              <p role="status" className="ui-eyebrow text-xs text-[var(--color-magenta)]">
                {t(`result.${status}`)}
              </p>
            ) : null}
          </form>
        )}
      </Dialog>
    </>
  );
}
