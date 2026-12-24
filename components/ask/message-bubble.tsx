"use client";
import katex from "katex";
import { lazy, Suspense, type JSX } from "react";
import { parseFences, type FencePart } from "@/lib/ask/render";
import { parseProse, type ProseRun } from "@/lib/ask/prose";
import { FurtherReading } from "./further-reading";
// Only pages that show maths load KaTeX's stylesheet.
import "katex/dist/katex.min.css";

// Heavy renderers (jsxgraph, mathjs, full simulation registry) are split out of
// the message bundle so the initial paint of a streamed answer doesn't wait on
// hundreds of KB of visualization code. Placeholders below mimic the final
// footprint to avoid layout shift when the real component hydrates.
const InlineScene = lazy(() => import("./inline-scene").then((m) => ({ default: m.InlineScene })));
const MathPlot = lazy(() => import("./math-plot").then((m) => ({ default: m.MathPlot })));

function ScenePlaceholder() {
  return (
    <div className="my-4 h-[320px] w-full animate-pulse rounded-[var(--radius-tray)] bg-[var(--color-surface-2)]" aria-label="Loading scene…" />
  );
}
function PlotPlaceholder() {
  return (
    <div className="my-4 aspect-[16/9] min-h-72 max-h-[440px] w-full animate-pulse rounded-[var(--radius-tray)] bg-[var(--color-surface-2)]" aria-label="Loading plot…" />
  );
}

export function MessageBubble({
  role, text, locale, live = false,
}: {
  role: "user" | "assistant";
  text: string;
  locale: string;
  /** True while the answer is still being written: its unfinished end is held back. */
  live?: boolean;
}) {
  const parts = parseFences(text);
  const isUser = role === "user";

  if (isUser) {
    return (
      <div className="my-3 ms-auto w-fit max-w-xl rounded-[var(--radius-tray)] rounded-se-[6px] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] px-4 py-3">
        {parts.map((p, i) => renderPart(p, i, locale, false))}
      </div>
    );
  }

  const cites = parts.filter(
    (p): p is Extract<FencePart, { kind: "cite" }> => p.kind === "cite",
  );
  const topicSlugs = dedupe(cites.filter((c) => c.targetKind === "topic").map((c) => c.slug));
  const physicistSlugs = dedupe(cites.filter((c) => c.targetKind === "physicist").map((c) => c.slug));
  const glossarySlugs = dedupe(cites.filter((c) => c.targetKind === "glossary").map((c) => c.slug));
  const hasSources = topicSlugs.length + physicistSlugs.length + glossarySlugs.length > 0;

  // Full-width wrapper: prose is capped to a readable measure per-part below,
  // while scenes/plots stretch to the whole chat column.
  return (
    <div className="my-4 me-auto w-full">
      <div className="mb-2 inline-flex items-center gap-1.5 ui-eyebrow text-[11px] text-[var(--color-cyan-dim)]">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        Physics.AI
      </div>
      <div className="text-[var(--color-fg-0)]">
        {parts.map((p, i) => renderPart(p, i, locale, live && i === parts.length - 1))}
      </div>
      {hasSources && (
        <div className="max-w-2xl">
          <FurtherReading
            topicSlugs={topicSlugs}
            physicistSlugs={physicistSlugs}
            glossarySlugs={glossarySlugs}
            locale={locale}
          />
        </div>
      )}
    </div>
  );
}

function dedupe(items: string[]): string[] {
  return Array.from(new Set(items));
}

function renderPart(p: FencePart, key: number, locale: string, live: boolean): JSX.Element {
  if (p.kind === "text") return <Prose key={key} text={p.text} live={live} />;
  if (p.kind === "scene") {
    return (
      <Suspense key={key} fallback={<ScenePlaceholder />}>
        <InlineScene id={p.id} params={p.params} locale={locale} />
      </Suspense>
    );
  }
  if (p.kind === "plot") {
    return (
      <Suspense key={key} fallback={<PlotPlaceholder />}>
        <MathPlot args={p.args} />
      </Suspense>
    );
  }
  if (p.kind === "cite") {
    // All cites (topic/physicist/glossary) surface as rich cards in the
    // Sources footer below. No inline chips — keeps the prose clean and the
    // footer is the single, comprehensive citation surface.
    return <span key={key} />;
  }
  return <span key={key} />;
}

function Prose({ text, live }: { text: string; live: boolean }) {
  return (
    <div className="max-w-2xl space-y-3 text-[15px] leading-relaxed text-[var(--color-fg-0)]">
      {parseProse(text, live).map((block, i) => {
        switch (block.kind) {
          case "display":
            return (
              <div
                key={i}
                dir="ltr"
                className="overflow-x-auto overflow-y-hidden"
                dangerouslySetInnerHTML={{ __html: typeset(block.tex, true) }}
              />
            );
          case "heading":
            return (
              <p key={i} className="pt-1 text-[17px] font-semibold leading-snug">
                <Runs runs={block.runs} />
              </p>
            );
          case "item":
            return (
              <div key={i} className="flex gap-2.5">
                <span className="min-w-4 shrink-0 tabular-nums text-[var(--color-fg-3)]">{block.marker}</span>
                <div className="min-w-0 flex-1">
                  <Runs runs={block.runs} />
                </div>
              </div>
            );
          case "paragraph":
            return (
              <p key={i} className="whitespace-pre-wrap">
                <Runs runs={block.runs} />
              </p>
            );
        }
      })}
    </div>
  );
}

function Runs({ runs }: { runs: ProseRun[] }) {
  return runs.map((run, i) => {
    if (run.kind === "math") return <span key={i} dir="ltr" dangerouslySetInnerHTML={{ __html: typeset(run.value, false) }} />;
    if (run.kind === "strong") return <strong key={i} className="font-semibold">{run.value}</strong>;
    return <span key={i}>{run.value}</span>;
  });
}

function typeset(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, { displayMode, throwOnError: false });
}
