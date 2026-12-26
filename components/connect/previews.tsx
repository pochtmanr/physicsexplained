import type { ReactNode } from "react";
import clsx from "clsx";
import surface from "@/components/sections/surface.module.css";
import { Badge } from "@/components/ui/badge";
import {
  BookOpenText,
  Calculator,
  CalendarDays,
  ChartSpline,
  GraduationCap,
  Search,
  Sigma,
  UserRound,
  type AppIcon,
} from "@/components/ui/icons";
import { texHtml } from "@/lib/mcp/math-html";

/**
 * Pictures of what the assistant shows for each thing the connector does, for
 * the /connect page: drawn here from the site's own parts, not screenshots, so
 * they follow the theme and the language. Formulas stay left-to-right.
 *
 * `t` is the page's translator, scoped to `common.pages.connect`.
 */
type T = (key: string) => string;

const HAIRLINE = "border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";

function Tex({ tex, className }: { tex: string; className?: string }) {
  return <span dir="ltr" className={className} dangerouslySetInnerHTML={{ __html: texHtml(tex, false) }} />;
}

/** The frame every picture sits in: a card with a title and a badge naming the kind. */
function PreviewCard({
  title,
  badge,
  icon,
  children,
}: {
  title: string;
  badge: string;
  icon: AppIcon;
  children: ReactNode;
}) {
  return (
    <div className={clsx(surface.card, "min-w-0 p-4")}>
      <div className="flex items-center justify-between gap-3">
        <span className="min-w-0 text-sm font-semibold text-[var(--color-fg-0)]">{title}</span>
        <Badge tone="cyan" icon={icon} className="shrink-0">
          {badge}
        </Badge>
      </div>
      {children}
    </div>
  );
}

const RANGE_TEX = "R = \\frac{v_0^{2}\\,\\sin 2\\theta}{g}";

/** The equation card: the formula, then each symbol with its meaning and unit. */
export function EquationPreview({ t }: { t: T }) {
  return (
    <PreviewCard title={t("hero.preview.title")} badge={t("hero.preview.badge")} icon={Sigma}>
      <div
        dir="ltr"
        className="overflow-x-auto py-4 text-center text-lg text-[var(--color-fg-0)]"
        dangerouslySetInnerHTML={{ __html: texHtml(RANGE_TEX, false) }}
      />
      <dl className={clsx("grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1.5 border-t pt-3 text-xs", HAIRLINE)}>
        {(
          [
            ["v_0", "v0", "\\text{m/s}"],
            ["\\theta", "theta", "\\text{rad}"],
            ["g", "g", "\\text{m/s}^2"],
          ] as const
        ).map(([symbol, key, unit]) => (
          <div key={key} className="contents">
            <dt>
              <Tex tex={symbol} />
            </dt>
            <dd className="text-[var(--color-fg-1)]">{t(`hero.preview.${key}`)}</dd>
            <dd className="text-[var(--color-fg-2)]">
              <Tex tex={unit} />
            </dd>
          </div>
        ))}
      </dl>
    </PreviewCard>
  );
}

/** A calculation: the values that went in, then the result with its unit. 20² · sin 90° / 9.80665 = 40.79 m. */
export function SolvePreview({ t }: { t: T }) {
  return (
    <PreviewCard title={t("hero.preview.title")} badge={t("previews.solve.badge")} icon={Calculator}>
      <p className="mt-4 text-xs font-medium text-[var(--color-fg-2)]">{t("previews.solve.used")}</p>
      <dl className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1.5 text-xs">
        {(
          [
            ["v0", "v_0 = 20\\ \\text{m/s}"],
            ["theta", "\\theta = 45^\\circ"],
            ["g", "g = 9.806\\,65\\ \\text{m/s}^2"],
          ] as const
        ).map(([key, tex]) => (
          <div key={key} className="contents">
            <dt className="text-[var(--color-fg-1)]">{t(`hero.preview.${key}`)}</dt>
            <dd className="text-[var(--color-fg-0)]">
              <Tex tex={tex} />
            </dd>
          </div>
        ))}
      </dl>
      <div className={clsx("mt-3 flex items-baseline justify-between gap-3 border-t pt-3", HAIRLINE)}>
        <span className="text-sm text-[var(--color-fg-1)]">{t("previews.solve.result")}</span>
        <Tex tex={"R \\approx 40.8\\ \\text{m}"} className="text-lg text-[var(--color-cyan)]" />
      </div>
    </PreviewCard>
  );
}

/** A damped oscillation with a 2 s period and its envelope, as the graph card draws it. */
export function GraphPreview({ t }: { t: T }) {
  const W = 320;
  const H = 150;
  const PAD = { l: 26, r: 8, t: 8, b: 20 };
  const T_MAX = 10;
  const TAU = 2.6;
  const x = (time: number) => PAD.l + (time / T_MAX) * (W - PAD.l - PAD.r);
  const y = (value: number) => PAD.t + ((1 - value) / 2) * (H - PAD.t - PAD.b);
  const path = (f: (time: number) => number) =>
    Array.from({ length: 201 }, (_, i) => {
      const time = (i / 200) * T_MAX;
      return `${i === 0 ? "M" : "L"}${x(time).toFixed(1)} ${y(f(time)).toFixed(1)}`;
    }).join("");
  const envelope = (time: number) => Math.exp(-time / TAU);

  return (
    <PreviewCard title={t("previews.plot.title")} badge={t("previews.plot.badge")} icon={ChartSpline}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t("previews.plot.alt")} direction="ltr" className="mt-3 block h-auto w-full">
        {[0, 2, 4, 6, 8, 10].map((tick) => (
          <g key={tick}>
            <line x1={x(tick)} x2={x(tick)} y1={PAD.t} y2={H - PAD.b} stroke="var(--color-fg-4)" strokeWidth="0.5" />
            <text x={x(tick)} y={H - 6} textAnchor="middle" fontSize="9" fill="var(--color-fg-2)">
              {tick}
            </text>
          </g>
        ))}
        {[-1, 0, 1].map((tick) => (
          <g key={tick}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(tick)} y2={y(tick)} stroke="var(--color-fg-4)" strokeWidth={tick === 0 ? 1 : 0.5} />
            <text x={PAD.l - 6} y={y(tick) + 3} textAnchor="end" fontSize="9" fill="var(--color-fg-2)">
              {tick}
            </text>
          </g>
        ))}
        <path d={path(envelope)} fill="none" stroke="var(--color-fg-3)" strokeWidth="1" strokeDasharray="3 3" />
        <path d={path((time) => -envelope(time))} fill="none" stroke="var(--color-fg-3)" strokeWidth="1" strokeDasharray="3 3" />
        <path
          d={path((time) => envelope(time) * Math.cos(Math.PI * time))}
          fill="none"
          stroke="var(--color-cyan)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
      <p dir="ltr" className="mt-1 text-center text-xs text-[var(--color-fg-2)]">
        <Tex tex={"x(t) = e^{-t/2.6}\\cos(\\pi t)"} />
      </p>
    </PreviewCard>
  );
}

/** Four dated events on a line, as the timeline card lists them. */
export function TimelinePreview({ t }: { t: T }) {
  const events = [
    ["1907", "e1"],
    ["1915", "e2"],
    ["1918", "e3"],
    ["1921", "e4"],
  ] as const;
  return (
    <PreviewCard title={t("previews.timeline.title")} badge={t("previews.timeline.badge")} icon={CalendarDays}>
      <ol className={clsx("mt-4 ms-1.5 flex flex-col gap-3 border-s ps-4", HAIRLINE)}>
        {events.map(([year, key]) => (
          <li key={key} className="relative">
            <span
              aria-hidden="true"
              className="absolute -start-[1.3rem] top-1.5 size-2 rounded-full bg-[var(--color-cyan)]"
            />
            <span className="font-mono text-xs text-[var(--color-cyan-dim)]">{year}</span>
            <p className="text-sm leading-snug text-[var(--color-fg-1)]">{t(`previews.timeline.${key}`)}</p>
          </li>
        ))}
      </ol>
    </PreviewCard>
  );
}

/** A search phrase and the three kinds of page it finds. */
export function SearchPreview({ t }: { t: T }) {
  const rows: readonly [string, AppIcon][] = [
    ["r1", BookOpenText],
    ["r2", Search],
    ["r3", UserRound],
  ];
  return (
    <div className={clsx(surface.card, "min-w-0 p-4")}>
      <p className={clsx("flex items-center gap-2 rounded-full border bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-fg-1)]", HAIRLINE)}>
        <Search aria-hidden="true" size={14} className="shrink-0 text-[var(--color-fg-2)]" />
        {t("previews.read.query")}
      </p>
      <ul className="mt-3 flex flex-col">
        {rows.map(([key, Icon], i) => (
          <li key={key} className={clsx("flex items-center justify-between gap-3 py-2.5", i > 0 && clsx("border-t", HAIRLINE))}>
            <span className="flex min-w-0 items-center gap-2 text-sm text-[var(--color-fg-0)]">
              <Icon aria-hidden="true" size={16} className="shrink-0 text-[var(--color-cyan)]" />
              <span className="min-w-0">{t(`previews.read.${key}.title`)}</span>
            </span>
            <Badge className="shrink-0">{t(`previews.read.${key}.kind`)}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The first three slides of a lesson outline. */
export function LessonPreview({ t }: { t: T }) {
  return (
    <PreviewCard title={t("previews.lesson.title")} badge={t("previews.lesson.badge")} icon={GraduationCap}>
      <ol className="mt-4 flex flex-col gap-2">
        {(["s1", "s2", "s3"] as const).map((key, i) => (
          <li key={key} className={clsx("flex items-center gap-3 rounded-[var(--radius-tile)] border bg-[var(--color-surface-2)] px-3 py-2.5", HAIRLINE)}>
            <span aria-hidden="true" className="font-mono text-xs tabular-nums text-[var(--color-cyan-dim)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-sm text-[var(--color-fg-1)]">{t(`previews.lesson.${key}`)}</span>
          </li>
        ))}
      </ol>
    </PreviewCard>
  );
}
