import clsx from "clsx";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import surface from "@/components/sections/surface.module.css";

interface Order {
  id: string;
  plan: string;
  amount_cents: number;
  currency: string;
  state: string;
  created_at: string;
}

function stateTone(state: string): BadgeTone {
  if (state === "completed") return "mint";
  if (state === "failed") return "red";
  if (state === "refunded") return "amber";
  return "neutral";
}

export function OrderHistory({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return (
      <div className={clsx(surface.tray, "px-4 py-5 text-sm text-[var(--color-fg-3)]")}>
        No payments yet.
      </div>
    );
  }
  return (
    <ul className={clsx(surface.tray, "space-y-1.5 p-1.5")}>
      {orders.map((o) => {
        const date = new Date(o.created_at).toLocaleDateString(undefined, {
          month: "short", day: "numeric", year: "numeric",
        });
        const amount = `$${(o.amount_cents / 100).toFixed(2)}`;
        return (
          <li
            key={o.id}
            className={clsx(surface.card, "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3")}
          >
            <div className="min-w-0">
              <div className="text-sm capitalize text-[var(--color-fg-0)]">{o.plan}</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-3)]">{date}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm tabular-nums text-[var(--color-fg-0)]">{amount}</span>
              <Badge tone={stateTone(o.state)}>{o.state}</Badge>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
