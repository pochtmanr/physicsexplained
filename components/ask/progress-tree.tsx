"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { BookOpen, ChartSpline, Globe, Search } from "@/components/ui/icons";

export interface ProgressStep {
  id: string;
  name: string;
  status: "running" | "ok" | "error";
  args?: Record<string, unknown>;
  preview?: string;
  startedAt?: number;  // ms epoch
  endedAt?: number;    // ms epoch
}

function useTick(active: boolean, periodMs = 500): number {
  const [, force] = useState(0);
  useEffect(() => {
    if (!active) return;
    const i = window.setInterval(() => force((n) => n + 1), periodMs);
    return () => window.clearInterval(i);
  }, [active, periodMs]);
  return 0;
}

function formatElapsed(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  const s = ms / 1000;
  return s < 10 ? `${s.toFixed(1)}s` : `${Math.round(s)}s`;
}

const LABELS: Record<string, (args?: Record<string, unknown>) => string> = {
  searchSiteContent: (a) => (a?.q ? `Searching site for “${String(a.q)}”` : "Searching site"),
  getContentEntry: (a) => {
    const slug = a?.slug ? String(a.slug) : "";
    return slug ? `Reading ${slug}` : "Reading article";
  },
  searchGlossary: (a) => (a?.q ? `Searching glossary for “${String(a.q)}”` : "Searching glossary"),
  listGlossaryByCategory: (a) => (a?.category ? `Glossary · ${String(a.category)}` : "Listing glossary terms"),
  searchScenes: (a) => (a?.q ? `Looking for a scene matching “${String(a.q)}”` : "Searching scenes"),
  showScene: (a) => (a?.sceneId ? `Rendering ${String(a.sceneId)}` : "Rendering scene"),
  plotFunction: (a) => (a?.expr ? `Plotting ${String(a.expr)}` : "Plotting"),
  plotParametric: () => "Plotting parametric curve",
  webSearch: (a) => (a?.q ? `Looking up ${String(a.q)}` : "Searching the web"),
  fetchUrl: (a) => (a?.url ? `Fetching ${shortUrl(String(a.url))}` : "Fetching page"),
};

function shortUrl(u: string): string {
  try {
    const url = new URL(u);
    return url.hostname.replace(/^www\./, "") + url.pathname;
  } catch {
    return u;
  }
}

/**
 * The tool calls behind an answer, closed under a "3 steps" line. While they
 * run, the loading line says what is happening (answer-loading.tsx).
 */
export function ProgressTree({ steps }: { steps: ProgressStep[] }) {
  const t = useTranslations("dashboard.ask");
  const [open, setOpen] = useState(false);
  if (steps.length === 0) return null;
  return (
    <div className="my-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex min-h-8 items-center gap-1.5 rounded-md text-[13px] text-[var(--color-fg-3)] transition-colors hover:text-[var(--color-fg-1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
      >
        <span aria-hidden="true" className={open ? "rotate-90" : "rtl:-scale-x-100"}>
          ›
        </span>
        {t("steps", { count: steps.length })}
      </button>
      {open && (
        <div className="mt-1 w-fit max-w-full space-y-0.5 rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] bg-[var(--color-surface-2)] px-3.5 py-2.5">
          {steps.map((s) => (
            <ProgressRow key={s.id} step={s} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProgressRow({ step }: { step: ProgressStep }) {
  const [open, setOpen] = useState(false);
  const subItems = getSubItems(step);
  const hasSub = subItems.length > 0;
  const label = (LABELS[step.name] ?? ((_a?: Record<string, unknown>) => step.name))(step.args);

  const dim = step.status === "running";
  const errored = step.status === "error";

  // Live-tick elapsed time while running; freeze at final duration once done.
  useTick(dim);
  const elapsedMs = step.startedAt
    ? (step.endedAt ?? Date.now()) - step.startedAt
    : 0;
  const showElapsed = step.startedAt !== undefined && (dim || elapsedMs >= 150);

  return (
    <div>
      <button
        type="button"
        onClick={() => hasSub && setOpen((o) => !o)}
        disabled={!hasSub}
        className={[
          "group flex items-center gap-2 w-full text-start text-[14px] leading-6 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]",
          hasSub ? "cursor-pointer" : "cursor-default",
          errored ? "text-[var(--color-magenta)]" : "text-[var(--color-fg-1)]",
        ].join(" ")}
      >
        <StepIcon name={step.name} status={step.status} />
        <span className={dim ? "opacity-70" : ""}>
          {label}
          {dim && <span className="ms-1 opacity-60">…</span>}
        </span>
        {showElapsed && (
          <span className="ms-1 font-mono text-[11px] tracking-normal text-[var(--color-fg-3)]">
            {formatElapsed(elapsedMs)}
          </span>
        )}
        {hasSub && (
          <span
            className={[
              "ms-1 inline-block transition-transform text-[var(--color-fg-3)]",
              open ? "rotate-90" : "rotate-0 rtl:-scale-x-100",
            ].join(" ")}
            aria-hidden
          >
            ›
          </span>
        )}
      </button>
      {hasSub && open && (
        <ul className="ms-7 mt-0.5 mb-1 space-y-0.5">
          {subItems.map((it, i) => (
            <li
              key={i}
              className="flex items-center gap-2 text-[13px] leading-5 text-[var(--color-fg-2)]"
            >
              <Search size={12} className="shrink-0 text-[var(--color-fg-3)]" />
              <span className="truncate">{it}</span>
            </li>
          ))}
          {step.preview && !subItems.includes(step.preview) && (
            <li className="flex items-center gap-2 text-[13px] leading-5 text-[var(--color-fg-3)]">
              <Search size={12} className="shrink-0 text-[var(--color-fg-3)]" />
              <span className="truncate italic">{step.preview}</span>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

function getSubItems(step: ProgressStep): string[] {
  const a = step.args ?? {};
  if (step.name === "webSearch" || step.name === "searchSiteContent" || step.name === "searchGlossary" || step.name === "searchScenes") {
    const q = typeof a.q === "string" ? a.q : "";
    const out: string[] = [];
    if (q) out.push(q);
    if (typeof a.kind === "string") out.push(`kind: ${a.kind}`);
    return out;
  }
  if (step.name === "fetchUrl" && typeof a.url === "string") return [a.url];
  if (step.name === "getContentEntry") {
    const out: string[] = [];
    if (typeof a.kind === "string") out.push(`kind: ${a.kind}`);
    if (typeof a.slug === "string") out.push(`slug: ${a.slug}`);
    return out;
  }
  if (step.name === "listGlossaryByCategory" && typeof a.category === "string") {
    return [a.category];
  }
  if (step.name === "plotFunction") {
    const out: string[] = [];
    if (typeof a.expr === "string") out.push(`y = ${a.expr}`);
    if (typeof a.variable === "string") out.push(`variable: ${a.variable}`);
    return out;
  }
  if (step.name === "plotParametric") {
    const out: string[] = [];
    if (typeof a.x === "string") out.push(`x(t) = ${a.x}`);
    if (typeof a.y === "string") out.push(`y(t) = ${a.y}`);
    return out;
  }
  if (step.name === "showScene" && typeof a.sceneId === "string") return [a.sceneId];
  return [];
}

function StepIcon({ name, status }: { name: string; status: ProgressStep["status"] }) {
  const base = "shrink-0 flex items-center justify-center";
  const dim = status === "running" ? "opacity-70" : "";
  const iconColor =
    status === "error"
      ? "text-[var(--color-magenta)]"
      : status === "ok"
      ? "text-[var(--color-fg-1)]"
      : "text-[var(--color-fg-2)]";
  const cls = `${base} ${dim} ${iconColor}`;
  if (name === "webSearch" || name === "fetchUrl") {
    return (
      <span className={cls} aria-hidden>
        <Globe size={16} />
      </span>
    );
  }
  if (name === "searchSiteContent" || name === "searchGlossary" || name === "searchScenes") {
    return (
      <span className={cls} aria-hidden>
        <Search size={14} />
      </span>
    );
  }
  if (name === "getContentEntry" || name === "listGlossaryByCategory") {
    return (
      <span className={cls} aria-hidden>
        <BookOpen size={16} />
      </span>
    );
  }
  if (name === "showScene" || name === "plotFunction" || name === "plotParametric") {
    return (
      <span className={cls} aria-hidden>
        <ChartSpline size={16} />
      </span>
    );
  }
  return (
    <span className={cls} aria-hidden>
      <DotIcon />
    </span>
  );
}

function DotIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10">
      <circle cx="5" cy="5" r="2.5" fill="currentColor" />
    </svg>
  );
}
