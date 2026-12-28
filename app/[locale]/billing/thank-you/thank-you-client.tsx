"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { ArrowRight, Check, Clock, AlertTriangle } from "@/components/ui/icons";
import { useFormatter, useTranslations } from "next-intl";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { PageLoader } from "@/components/layout/page-loader";
import { Link } from "@/i18n/navigation";
import { PLANS, type PlanId } from "@/lib/billing/plans";
import { PAGE_SHELL } from "@/lib/layout";
import surface from "@/components/sections/surface.module.css";
import motion from "./thank-you.module.css";

interface OrderPayload {
  orderId: string;
  plan: string;
  amountCents: number;
  currency: string;
  state: "pending" | "completed" | "failed" | "refunded";
  createdAt: string;
}

type Phase = "polling" | "success" | "failed" | "refunded" | "timeout" | "error";
type Settled = Exclude<Phase, "polling">;

const POLL_INTERVAL_MS = 2000;
const MAX_ATTEMPTS = 30; // ~60 seconds
/** Checks that may fail in a row (a dropped connection, a 5xx) before saying so. */
const MAX_FAILURES = 4;

/**
 * Where the reader lands after paying: waits for the payment processor to
 * confirm the order, then says plainly what happened and what to do next.
 */
export function ThankYouClient({ orderId }: { orderId: string }) {
  const t = useTranslations("dashboard.thankYou");
  const format = useFormatter();
  const [phase, setPhase] = useState<Phase>("polling");
  const [order, setOrder] = useState<OrderPayload | null>(null);
  const attemptsRef = useRef(0);
  const failuresRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const failedCheck = () => {
      failuresRef.current += 1;
      if (failuresRef.current >= MAX_FAILURES) setPhase("error");
      else timer = setTimeout(poll, POLL_INTERVAL_MS);
    };

    const poll = async () => {
      if (cancelled) return;
      attemptsRef.current += 1;
      try {
        const res = await fetch(`/api/billing/orders/${encodeURIComponent(orderId)}`, {
          cache: "no-store",
        });
        if (cancelled) return;
        if (!res.ok) {
          // A 4xx (signed out, not this reader's order) will not change by asking again.
          if (res.status >= 500 || res.status === 429) failedCheck();
          else setPhase("error");
          return;
        }
        const data = (await res.json()) as OrderPayload;
        if (cancelled) return;
        failuresRef.current = 0;
        setOrder(data);

        if (data.state === "completed") { setPhase("success"); return; }
        if (data.state === "failed" || data.state === "refunded") { setPhase(data.state); return; }

        if (attemptsRef.current >= MAX_ATTEMPTS) { setPhase("timeout"); return; }
        timer = setTimeout(poll, POLL_INTERVAL_MS);
      } catch {
        if (!cancelled) failedCheck();
      }
    };

    poll();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [orderId]);

  const planLabel = order ? (PLANS[order.plan as PlanId]?.label ?? order.plan) : "";
  const amount = (o: OrderPayload) => {
    try {
      return format.number(o.amountCents / 100, { style: "currency", currency: o.currency });
    } catch {
      return `${o.currency} ${(o.amountCents / 100).toFixed(2)}`;
    }
  };

  const billingLink = (variant: "primary" | "ghost", label: string) => (
    <Link href="/dashboard/billing" className={buttonVariants({ variant, size: "hero", className: "nav-link" })}>
      {label}
    </Link>
  );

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
              <PageLoader label={t("verifying")} fill className="!min-h-0 !p-0" />
              <p className="mt-2 max-w-[42ch] text-base text-[var(--color-fg-2)]">{t("verifyingText")}</p>
            </div>
          ) : (
            <div className={clsx("w-full max-w-xl", phase === "success" && motion.arrive)}>
              <StateHeader
                phase={phase}
                title={phase === "success" && order ? t("success.titlePlan", { plan: planLabel }) : t(`${phase}.title`)}
                body={t(`${phase}.text`)}
                badge={
                  order ? (
                    <Badge tone={ORDER_TONE[order.state]} dot={order.state === "completed"}>
                      {t(`state.${order.state}`)}
                    </Badge>
                  ) : null
                }
              />

              {order && (phase === "success" || phase === "refunded") ? (
                <dl className={clsx(surface.tray, "mt-8 px-4 py-1")}>
                  <Row label={t("plan")} value={planLabel} />
                  <Row label={t("amount")} value={amount(order)} />
                  <Row label={t("date")} value={format.dateTime(new Date(order.createdAt), { dateStyle: "long" })} />
                  <Row label={t("orderId")} value={order.orderId} mono last />
                </dl>
              ) : null}

              <div className="mt-8 flex flex-wrap gap-2">
                {phase === "success" ? (
                  <>
                    <Link href="/ask" className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link" })}>
                      {t("startAsking")}
                      <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
                    </Link>
                    {billingLink("ghost", t("viewBilling"))}
                  </>
                ) : null}
                {phase === "failed" ? billingLink("primary", t("tryAgain")) : null}
                {phase === "refunded" ? billingLink("primary", t("viewBilling")) : null}
                {phase === "timeout" || phase === "error" ? (
                  <>
                    <Button variant="primary" size="hero" onClick={() => window.location.reload()}>
                      {t("reload")}
                    </Button>
                    {billingLink("ghost", t("viewBilling"))}
                  </>
                ) : null}
              </div>

              {phase === "success" ? (
                <p className="mt-4 text-sm text-[var(--color-fg-3)]">{t("receipt")}</p>
              ) : (
                <p className="mt-4">
                  <Link href="/support?category=billing#contact" className="nav-link text-sm text-[var(--color-fg-2)] underline decoration-[color-mix(in_srgb,var(--color-fg-2)_40%,transparent)] underline-offset-4 transition-colors hover:text-[var(--color-cyan)]">
                    {t("support")}
                  </Link>
                </p>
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

const LOOK: Record<Settled, { icon: ReactNode; tone: string }> = {
  success: { icon: <Check size={22} aria-hidden="true" />, tone: "var(--color-mint)" },
  failed: { icon: <AlertTriangle size={22} aria-hidden="true" />, tone: "var(--color-red)" },
  refunded: { icon: <Clock size={22} aria-hidden="true" />, tone: "var(--color-amber)" },
  timeout: { icon: <Clock size={22} aria-hidden="true" />, tone: "var(--color-amber)" },
  error: { icon: <AlertTriangle size={22} aria-hidden="true" />, tone: "var(--color-red)" },
};

function StateHeader({ phase, title, body, badge }: { phase: Settled; title: string; body: string; badge: ReactNode }) {
  const { icon, tone } = LOOK[phase];
  return (
    <div role="status" aria-live="polite">
      <div className="flex items-center gap-3">
        <span
          className={clsx(
            "flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-tile)] border",
            phase === "success" && motion.mark,
          )}
          style={{
            color: tone,
            borderColor: `color-mix(in srgb, ${tone} 45%, transparent)`,
            background: `color-mix(in srgb, ${tone} 12%, transparent)`,
          }}
        >
          {icon}
        </span>
        {badge}
      </div>
      <h1 className="mt-6 text-3xl tracking-tight leading-[1.1] text-[var(--color-fg-0)] md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[var(--color-fg-1)] md:text-lg">{body}</p>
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
      <dt className="shrink-0 ui-eyebrow text-xs text-[var(--color-fg-3)]">{label}</dt>
      <dd
        className={clsx(
          "min-w-0 truncate text-end",
          mono ? "font-mono text-xs text-[var(--color-fg-1)]" : "text-sm text-[var(--color-fg-0)]",
        )}
        title={value}
        dir={mono ? "ltr" : undefined}
      >
        {value}
      </dd>
    </div>
  );
}
