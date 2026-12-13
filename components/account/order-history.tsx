import clsx from "clsx";
import { Receipt } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { EmptyState } from "@/components/dashboard/dash-page";
import { PLANS, type PlanId } from "@/lib/billing/plans";
import surface from "@/components/sections/surface.module.css";

interface Order {
  id: string;
  plan: string;
  amount_cents: number;
  currency: string;
  state: string;
  created_at: string;
}

const STATE_TONE: Record<string, BadgeTone> = {
  pending: "amber",
  completed: "mint",
  failed: "red",
  refunded: "amber",
};

const COLUMNS = "grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 sm:grid-cols-[8rem_1fr_6rem_7rem]";
const HEAD = "font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-3)]";

/** The reader's payments, newest first: date, plan, amount, state. */
export function OrderHistory({ orders }: { orders: Order[] }) {
  const t = useTranslations("dashboard.orders");
  const format = useFormatter();

  if (orders.length === 0) {
    return (
      <div className={surface.tray}>
        <EmptyState icon={<Receipt size={18} strokeWidth={1.6} />} title={t("empty")} text={t("emptyText")} />
      </div>
    );
  }

  const money = (order: Order) => {
    try {
      return format.number(order.amount_cents / 100, { style: "currency", currency: order.currency });
    } catch {
      // A currency code the formatter does not know: show it as it is stored.
      return `${order.currency} ${(order.amount_cents / 100).toFixed(2)}`;
    }
  };

  return (
    <div className={clsx(surface.tray, "p-1.5")}>
      <div aria-hidden="true" className={clsx(COLUMNS, HEAD, "hidden px-4 py-2 sm:grid")}>
        <span>{t("date")}</span>
        <span>{t("plan")}</span>
        <span className="text-end">{t("amount")}</span>
        <span className="text-end">{t("status")}</span>
      </div>
      <ul className="space-y-1.5">
        {orders.map((o) => (
          <li key={o.id} className={clsx(surface.card, COLUMNS, "px-4 py-3")}>
            <span className={clsx(HEAD, "order-3 sm:order-none")}>
              {format.dateTime(new Date(o.created_at), { dateStyle: "medium" })}
            </span>
            <span className="order-1 text-sm text-[var(--color-fg-0)] sm:order-none">
              {PLANS[o.plan as PlanId]?.label ?? o.plan}
            </span>
            <span className="order-2 text-end font-mono text-sm tabular-nums text-[var(--color-fg-0)] sm:order-none">
              {money(o)}
            </span>
            <span className="order-4 flex justify-end sm:order-none">
              <Badge tone={STATE_TONE[o.state] ?? "neutral"}>
                {o.state in STATE_TONE ? t(`state.${o.state}`) : o.state}
              </Badge>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
