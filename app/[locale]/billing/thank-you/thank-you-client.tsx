"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Check, Clock, AlertTriangle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { PageLoader } from "@/components/layout/page-loader";
import { PAGE_SHELL } from "@/lib/layout";
import surface from "@/components/sections/surface.module.css";

interface OrderPayload {
  orderId: string;
  plan: string;
  amountCents: number;
  currency: string;
  state: "pending" | "completed" | "failed" | "refunded";
  createdAt: string;
}

type Phase = "polling" | "success" | "failed" | "timeout" | "error";

const PLAN_LABEL: Record<string, string> = { starter: "Starter", pro: "Pro" };
const POLL_INTERVAL_MS = 2000;
const MAX_ATTEMPTS = 30; // ~60 seconds

export function ThankYouClient({ orderId, locale }: { orderId: string; locale: string }) {
  const [phase, setPhase] = useState<Phase>("polling");
  const [order, setOrder] = useState<OrderPayload | null>(null);
  const attemptsRef = useRef(0);

  useEffect(() => {
    let cancelled = false;

    const poll = async () => {
      if (cancelled) return;
      attemptsRef.current += 1;
      try {
        const res = await fetch(`/api/billing/orders/${encodeURIComponent(orderId)}`, {
          cache: "no-store",
        });
        if (!res.ok) {
          if (cancelled) return;
          setPhase("error");
          return;
        }
        const data = (await res.json()) as OrderPayload;
        if (cancelled) return;
        setOrder(data);

        if (data.state === "completed") { setPhase("success"); return; }
        if (data.state === "failed" || data.state === "refunded") { setPhase("failed"); return; }

        if (attemptsRef.current >= MAX_ATTEMPTS) { setPhase("timeout"); return; }
        setTimeout(poll, POLL_INTERVAL_MS);
      } catch {
        if (!cancelled) setPhase("error");
      }
    };

    poll();
    return () => { cancelled = true; };
  }, [orderId]);

  return (
    <section className={`${PAGE_SHELL} pt-2 md:pt-4`}>
      <div className={clsx(surface.shell, "p-2 md:p-4")}>
        <div
          className={clsx(
            surface.card,
            "grid min-h-[calc(100dvh-var(--nav-h,4rem)-6rem)] place-items-center px-4 py-10 md:px-8 md:py-16",
          )}
        >
          {phase === "polling" ? (
            <div className="flex w-full flex-col items-center text-center">
              <PageLoader label="Verifying payment" fill className="!min-h-0 !p-0" />
              <p className="mt-2 max-w-[42ch] text-base text-[var(--color-fg-2)]">
                Hang tight — confirming with the payment processor.
              </p>
            </div>
          ) : (
            <div className="w-full max-w-xl">
              <StateHeader phase={phase} order={order} />

              {order && phase === "success" && (
                <dl className={clsx(surface.tray, "mt-8 px-4 py-1")}>
                  <Row label="Plan" value={PLAN_LABEL[order.plan] ?? order.plan} />
                  <Row label="Amount" value={`${order.currency} ${(order.amountCents / 100).toFixed(2)}`} />
                  <Row label="Order ID" value={order.orderId} mono last />
                </dl>
              )}

              {phase === "success" && (
                <div className="mt-8">
                  <Link
                    href={`/${locale}/ask`}
                    className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link" })}
                  >
                    Start asking
                    <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
                  </Link>
                  <p className="mt-4 text-sm text-[var(--color-fg-3)]">
                    A receipt has been emailed to you.
                  </p>
                </div>
              )}

              {(phase === "failed" || phase === "error") && (
                <div className="mt-8">
                  <Link
                    href={`/${locale}/ask?drawer=billing`}
                    className={buttonVariants({ variant: "secondary", size: "hero", className: "nav-link" })}
                  >
                    Back to billing
                  </Link>
                </div>
              )}

              {phase === "timeout" && (
                <div className="mt-6 space-y-6">
                  <p className="text-base leading-relaxed text-[var(--color-fg-2)]">
                    We haven&apos;t heard back from the payment processor yet. Your plan will activate
                    automatically once confirmed — check back in a minute or reload this page.
                  </p>
                  <Button
                    variant="secondary"
                    size="hero"
                    onClick={() => window.location.reload()}
                  >
                    Reload
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const ORDER_TONE: Record<OrderPayload["state"], BadgeTone> = {
  pending: "amber",
  completed: "mint",
  failed: "red",
  refunded: "amber",
};

interface StateCopy {
  title: string;
  body?: string;
  icon: ReactNode;
  /** Accent colour token for the icon tile. */
  tone: string;
}

const COPY: Record<Exclude<Phase, "polling">, StateCopy> = {
  success: {
    title: "Payment confirmed",
    body: "Your plan is active. You can start asking now.",
    icon: <Check size={22} aria-hidden="true" />,
    tone: "var(--color-mint)",
  },
  failed: {
    title: "Payment did not complete",
    body: "Nothing was charged. You can try again from the billing tab.",
    icon: <AlertTriangle size={22} aria-hidden="true" />,
    tone: "var(--color-red)",
  },
  timeout: {
    title: "Still waiting",
    icon: <Clock size={22} aria-hidden="true" />,
    tone: "var(--color-amber)",
  },
  error: {
    title: "Could not verify",
    body: "We couldn't reach the verification endpoint. Your payment may still go through.",
    icon: <AlertTriangle size={22} aria-hidden="true" />,
    tone: "var(--color-red)",
  },
};

function StateHeader({ phase, order }: { phase: Exclude<Phase, "polling">; order: OrderPayload | null }) {
  const copy = COPY[phase];
  return (
    <div role="status" aria-live="polite">
      <div className="flex items-center gap-3">
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-tile)] border"
          style={{
            color: copy.tone,
            borderColor: `color-mix(in srgb, ${copy.tone} 45%, transparent)`,
            background: `color-mix(in srgb, ${copy.tone} 12%, transparent)`,
          }}
        >
          {copy.icon}
        </span>
        {order ? (
          <Badge tone={ORDER_TONE[order.state]} dot={order.state === "completed"}>
            {order.state}
          </Badge>
        ) : null}
      </div>
      <h1 className="mt-6 text-3xl tracking-tight leading-[1.1] text-[var(--color-fg-0)] md:text-5xl">
        {copy.title}
      </h1>
      {copy.body ? (
        <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[var(--color-fg-1)] md:text-lg">
          {copy.body}
        </p>
      ) : null}
    </div>
  );
}

function Row({ label, value, mono, last }: { label: string; value: string; mono?: boolean; last?: boolean }) {
  return (
    <div
      className={clsx(
        "flex items-baseline justify-between gap-3 py-3",
        !last && "border-b border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]",
      )}
    >
      <dt className="shrink-0 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">{label}</dt>
      <dd
        className={clsx(
          "min-w-0 truncate text-end",
          mono ? "font-mono text-xs text-[var(--color-fg-1)]" : "text-sm text-[var(--color-fg-0)]",
        )}
        title={value}
      >
        {value}
      </dd>
    </div>
  );
}
