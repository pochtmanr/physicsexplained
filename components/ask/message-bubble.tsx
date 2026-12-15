"use client";
import katex from "katex";
import { lazy, Suspense, type JSX } from "react";
import { parseFences, type FencePart } from "@/lib/ask/render";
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
  role, text, locale,
}: { role: "user" | "assistant"; text: string; locale: string }) {
  const parts = parseFences(text);
  const isUser = role === "user";

  if (isUser) {
    return (
      <div className="my-3 ms-auto w-fit max-w-xl rounded-[var(--radius-tray)] rounded-se-[6px] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] px-4 py-3">
        {parts.map((p, i) => renderPart(p, i, locale))}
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
        {parts.map((p, i) => renderPart(p, i, locale))}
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

function renderPart(p: FencePart, key: number, locale: string): JSX.Element {
  if (p.kind === "text") return <Prose key={key} text={p.text} />;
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

function Prose({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  const re = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let last = 0; let m: RegExpExecArray | null; let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(<span key={`t${i++}`}>{text.slice(last, m.index)}</span>);
    const display = m[0].startsWith("$$");
    const tex = m[0].replace(/^\$+|\$+$/g, "");
    const html = katex.renderToString(tex, { displayMode: display, throwOnError: false });
    nodes.push(<span key={`m${i++}`} dangerouslySetInnerHTML={{ __html: html }} />);
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(<span key={`t${i++}`}>{text.slice(last)}</span>);
  return (
    <div className="max-w-2xl whitespace-pre-wrap leading-relaxed text-[var(--color-fg-0)] text-[15px]">
      {nodes}
    </div>
  );
}
