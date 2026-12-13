import clsx from "clsx";
import { useFormatter, useTranslations } from "next-intl";
import type { BillingSnapshot } from "@/lib/billing/snapshot";

function daysUntil(iso: string): number {
  const d = new Date(iso).getTime() - Date.now();
  return Math.max(0, Math.round(d / 86_400_000));
}

/** Fill tone: cyan, amber from 75%, red from 90%. */
function tone(percent: number): string {
  if (percent >= 90) return "var(--color-red)";
  if (percent >= 75) return "var(--color-amber)";
  return "var(--color-cyan)";
}

export function UsageMeter({ snapshot }: { snapshot: BillingSnapshot }) {
  const t = useTranslations("dashboard.usage");
  const format = useFormatter();
  const percent = Math.max(0, Math.min(100, snapshot.percentUsed));
  const fill = tone(snapshot.percentUsed);
  const tokens = (n: number) => format.number(n, { notation: "compact", maximumFractionDigits: 1 });
  const free = snapshot.plan.id === "free";

  const main = free
    ? t("questions", { used: snapshot.freeQuestionsUsed, total: snapshot.plan.freeQuestions })
    : t("tokens", { used: tokens(snapshot.tokensUsed), total: tokens(snapshot.tokensAllowance) });
  const resets = t("resets", { days: daysUntil(snapshot.cycleEnd) });

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-[var(--color-fg-1)]">{main}</span>
        <span
          className={clsx("font-mono text-sm tabular-nums", snapshot.percentUsed < 75 && "text-[var(--color-fg-0)]")}
          style={snapshot.percentUsed >= 75 ? { color: fill } : undefined}
        >
          {format.number(snapshot.percentUsed / 100, { style: "percent" })}
        </span>
      </div>
      <div
        role="meter"
        aria-label={main}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-2 w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--color-fg-4)_55%,transparent)]"
      >
        <div
          className="h-full rounded-full transition-[width] duration-[var(--duration-base)] ease-out motion-reduce:transition-none"
          style={{
            width: `${percent}%`,
            background: fill,
            boxShadow: `0 0 12px -2px color-mix(in srgb, ${fill} 60%, transparent)`,
          }}
        />
      </div>
      <div className="flex flex-wrap justify-between gap-x-3 font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-3)]">
        {free ? null : <span>{t("left", { count: snapshot.questionsRemaining })}</span>}
        <span>{resets}</span>
      </div>
    </div>
  );
}
