import clsx from "clsx";
import type { BillingSnapshot } from "@/lib/billing/snapshot";

function fmtTokens(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "k";
  return String(n);
}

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
  const percent = Math.max(0, Math.min(100, snapshot.percentUsed));
  const fill = tone(snapshot.percentUsed);

  const main =
    snapshot.plan.id === "free"
      ? `${snapshot.freeQuestionsUsed} / ${snapshot.plan.freeQuestions} questions used`
      : `${fmtTokens(snapshot.tokensUsed)} / ${fmtTokens(snapshot.tokensAllowance)} tokens`;

  const sub =
    snapshot.plan.id === "free"
      ? `resets in ${daysUntil(snapshot.cycleEnd)}d`
      : `~ ${snapshot.questionsRemaining.toLocaleString()} questions · resets in ${daysUntil(snapshot.cycleEnd)}d`;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-[var(--color-fg-1)]">{main}</span>
        <span
          className={clsx("font-mono text-sm tabular-nums", snapshot.percentUsed < 75 && "text-[var(--color-fg-0)]")}
          style={snapshot.percentUsed >= 75 ? { color: fill } : undefined}
        >
          {snapshot.percentUsed}%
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
      <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-3)]">{sub}</div>
    </div>
  );
}
