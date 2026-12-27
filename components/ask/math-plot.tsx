"use client";
import { useEffect, useRef, useState } from "react";
import { compile, parse, type EvalFunction } from "mathjs";
import { useTranslations } from "next-intl";
import { SceneCard } from "@/components/layout/scene-card";
import { useThemeColors, type ThemeColors } from "@/lib/hooks/use-theme-colors";
import { checkSafeExpr } from "@/lib/math/safe-expr";
import { plotRange, plotValue } from "@/lib/plots/geometry";

type FnArgs = {
  kind: "function"; expr: string; variable: "t" | "x" | "theta";
  domain: [number, number]; params?: Record<string, number>;
  ylabel?: string; xlabel?: string;
  overlays?: Array<{ expr: string; params?: Record<string, number> }>;
};
type ParamArgs = {
  kind: "parametric"; x: string; y: string; variable: "t";
  domain: [number, number]; params?: Record<string, number>;
};
type Args = FnArgs | ParamArgs;

const PALETTE_KEYS: Array<keyof ThemeColors> = ["cyan", "magenta", "fg1"];

export function MathPlot({ args }: { args: Args | Record<string, unknown> }) {
  const ref = useRef<HTMLDivElement>(null);
  const colors = useThemeColors();
  const t = useTranslations("common.plot");
  const a = isPlotArgs(args) ? args : null;
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const resetRef = useRef<(() => void) | null>(null);
  const navigateRef = useRef<((key: string) => boolean) | null>(null);
  const key = JSON.stringify({ args, colors });

  useEffect(() => {
    let disposed = false;
    let disposeBoard: (() => void) | undefined;
    setState("loading");
    resetRef.current = null;
    navigateRef.current = null;
    (async () => {
      try {
        if (!a) throw new Error("Invalid plot arguments");
        const JXGModule = await import("jsxgraph");
        const JXG = (JXGModule as unknown as { default: typeof JXGModule }).default ?? JXGModule;
        if (disposed || !ref.current) return;
        ref.current.innerHTML = "";
        // Derive the viewport from the actual plot so the x-axis matches the
        // domain the user asked for, and the y-axis is scaled to the sampled
        // range of the expression. Previously a fixed [-10, 6, 10, -6] box
        // clipped any domain outside [-10, 10] and flattened tall curves.
        const bbox = computeBoundingBox(a);
        if (!bbox) throw new Error("No real plot samples in this domain");
        const board = JXG.JSXGraph.initBoard(ref.current, {
          boundingbox: bbox,
          axis: true,
          showNavigation: false,
          showCopyright: false,
          keepAspectRatio: a.kind === "parametric",
          resize: { enabled: true },
          keyboard: { enabled: true },
          pan: { enabled: true, needTwoFingers: true },
          zoom: { wheel: false },
          defaultAxes: {
            x: { strokeColor: colors.fg2, ticks: { strokeColor: colors.fg2, label: { color: colors.fgLabel } } },
            y: { strokeColor: colors.fg2, ticks: { strokeColor: colors.fg2, label: { color: colors.fgLabel } } },
          },
        } as Record<string, unknown>);
        disposeBoard = () => JXG.JSXGraph.freeBoard(board);
        resetRef.current = () => board.setBoundingBox(bbox, a.kind === "parametric");
        navigateRef.current = (key) => {
          switch (key) {
            case "ArrowLeft": board.clickLeftArrow(); break;
            case "ArrowRight": board.clickRightArrow(); break;
            case "ArrowUp": board.clickUpArrow(); break;
            case "ArrowDown": board.clickDownArrow(); break;
            case "+": case "=": board.zoomIn(); break;
            case "-": case "−": board.zoomOut(); break;
            case "Home": resetRef.current?.(); break;
            default: return false;
          }
          return true;
        };

        // Transparent JSXGraph background — let SceneCard's bg show through.
        const inner = ref.current.querySelector("svg, .JXGtext")?.parentElement;
        if (inner) (inner as HTMLElement).style.background = "transparent";
        ref.current.style.background = "transparent";

        if (a.kind === "function") {
          plotFn(board, a, colors.cyan);
          (a.overlays ?? []).forEach((o, i) => {
            const colorKey = PALETTE_KEYS[(i + 1) % PALETTE_KEYS.length];
            plotFn(
              board,
              { ...a, expr: o.expr, params: { ...a.params, ...o.params } },
              String(colors[colorKey]),
            );
          });
        } else if (a.kind === "parametric") {
          plotParam(board, a, colors.cyan);
        }
        setState("ready");
      } catch (e) {
        disposeBoard?.();
        disposeBoard = undefined;
        resetRef.current = null;
        navigateRef.current = null;
        if (disposed) return;
        setState("error");
        console.error("MathPlot render error", e);
      }
    })();
    return () => {
      disposed = true;
      resetRef.current = null;
      navigateRef.current = null;
      disposeBoard?.();
    };
  }, [key]);

  return (
    // my-4! — SceneCard's essay default is my-16; too airy for chat replies.
    <SceneCard caption={a ? buildCaption(a) : t("title")} className="my-4! min-w-0 w-full">
      {state === "loading" ? <p role="status" className="px-3 py-2 text-sm text-[var(--color-fg-2)]">{t("loading")}</p> : null}
      {state === "error" ? <p role="alert" className="px-3 py-2 text-sm text-[var(--color-fg-1)]">{t("error")}</p> : null}
      <div ref={ref} hidden={state === "error"} role="img" aria-label={a ? buildCaption(a) : t("title")} dir="ltr" tabIndex={0} onKeyDown={(event) => {
        if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey) return;
        if (navigateRef.current?.(event.key)) { event.preventDefault(); event.stopPropagation(); }
      }} className="w-full aspect-[16/9] min-h-72 max-h-[440px] overflow-hidden rounded-[var(--radius-tile)] focus-visible:outline-2 focus-visible:outline-[var(--color-cyan)] jxgbox" />
      {state === "ready" ? <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs text-[var(--color-fg-2)]">
        <p>{t("keyboard")}</p>
        <button type="button" onClick={() => resetRef.current?.()} className="min-h-9 rounded-[var(--radius-control)] border border-[var(--color-fg-4)] px-3 focus-visible:outline-2 focus-visible:outline-[var(--color-cyan)]">{t("reset")}</button>
      </div> : null}
      {a?.kind === "function" && (a.xlabel || a.ylabel) ? <p dir="ltr" className="px-3 pb-2 text-xs text-[var(--color-fg-2)]">{[a.xlabel && `x: ${a.xlabel}`, a.ylabel && `y: ${a.ylabel}`].filter(Boolean).join(" · ")}</p> : null}
    </SceneCard>
  );
}

function isPlotArgs(value: Args | Record<string, unknown>): value is Args {
  if (!value || typeof value !== "object") return false;
  const a = value as Partial<Args>;
  if (!Array.isArray(a.domain) || a.domain.length !== 2 || !a.domain.every(Number.isFinite) || a.domain[0] >= a.domain[1]) return false;
  if (!["x", "t", "theta"].includes(a.variable ?? "")) return false;
  const params = (p: unknown) => p === undefined || (p !== null && typeof p === "object" && !Array.isArray(p) && Object.values(p).every((v) => typeof v === "number" && Number.isFinite(v)));
  const expression = (expr: unknown) => typeof expr === "string" && expr.length > 0 && expr.length <= 200;
  if (!params(a.params)) return false;
  if (a.kind === "parametric") return expression(a.x) && expression(a.y);
  if (a.kind !== "function" || !expression(a.expr)) return false;
  return a.overlays === undefined || (Array.isArray(a.overlays) && a.overlays.length <= 3 && a.overlays.every((o) => o && expression(o.expr) && params(o.params)));
}

function compilePlot(expr: string): EvalFunction {
  const safe = checkSafeExpr(parse(expr), { extraNodeTypes: ["ConditionalNode", "RelationalNode"] });
  if (!safe.ok) throw new Error(safe.reason);
  return compile(expr);
}

function realValue(fn: EvalFunction, scope: Record<string, number>): number {
  try {
    const value = fn.evaluate(scope);
    return typeof value === "number" && Number.isFinite(value) ? value : NaN;
  } catch { return NaN; }
}

function buildCaption(a: Args): string {
  if (a.kind === "function") {
    const main = `y = ${a.expr}`;
    const overlays = (a.overlays ?? []).map((o) => o.expr).join(", ");
    const formula = overlays ? `${main}, ${overlays}` : main;
    return `Plot — ${formula} · ${a.variable} ∈ [${a.domain[0]}, ${a.domain[1]}]`;
  }
  return `Plot — x = ${a.x}, y = ${a.y} · t ∈ [${a.domain[0]}, ${a.domain[1]}]`;
}

function plotFn(board: unknown, a: FnArgs, stroke: string) {
  const fn = compilePlot(a.expr);
  (board as { create: (t: string, args: unknown[], opts: Record<string, unknown>) => unknown }).create(
    "functiongraph",
    [
      (v: number) => realValue(fn, { ...(a.params ?? {}), [a.variable]: v }),
      a.domain[0], a.domain[1],
    ],
    { strokeWidth: 2, strokeColor: stroke },
  );
}

function plotParam(board: unknown, a: ParamArgs, stroke: string) {
  const fx = compilePlot(a.x); const fy = compilePlot(a.y);
  (board as { create: (t: string, args: unknown[], opts: Record<string, unknown>) => unknown }).create(
    "curve",
    [
      (t: number) => realValue(fx, { ...(a.params ?? {}), [a.variable]: t }),
      (t: number) => realValue(fy, { ...(a.params ?? {}), [a.variable]: t }),
      a.domain[0], a.domain[1],
    ],
    { strokeWidth: 2, strokeColor: stroke },
  );
}

// JSXGraph boundingbox = [xMin, yMax, xMax, yMin].
// Sample the plot over its domain to derive a viewport that actually contains
// it. No real samples produces a controlled error instead of an empty board.
const SAMPLES = 200;
const Y_PAD_FRAC = 0.1;
function computeBoundingBox(a: Args): [number, number, number, number] | null {
  const [d0, d1] = a.domain;
  const xMin = Math.min(d0, d1);
  const xMax = Math.max(d0, d1);
  if (!Number.isFinite(xMin) || !Number.isFinite(xMax) || xMax === xMin) return null;

  try {
    if (a.kind === "function") {
      const fn = compilePlot(a.expr);
      const overlays = (a.overlays ?? []).map((o) => compilePlot(o.expr));
      const ys: number[] = [];
      sampleRange(xMin, xMax, (x) => {
        pushFiniteEval(ys, fn, { ...(a.params ?? {}), [a.variable]: x });
        overlays.forEach((ofn, i) => {
          const overlayParams = { ...(a.params ?? {}), ...(a.overlays?.[i].params ?? {}), [a.variable]: x };
          pushFiniteEval(ys, ofn, overlayParams);
        });
      });
      if (!ys.length) return null;
      const { lo, hi } = padRange(ys);
      return [xMin, hi, xMax, lo];
    }

    // Parametric — derive both axes from sampled (x(t), y(t)).
    const fx = compilePlot(a.x);
    const fy = compilePlot(a.y);
    const xs: number[] = [];
    const ys: number[] = [];
    sampleRange(xMin, xMax, (t) => {
      const scope = { ...(a.params ?? {}), [a.variable]: t };
      const x = realValue(fx, scope);
      const y = realValue(fy, scope);
      if (Number.isFinite(x) && Number.isFinite(y)) { xs.push(x); ys.push(y); }
    });
    if (!xs.length) return null;
    const x = padRange(xs);
    const y = padRange(ys);
    return [x.lo, y.hi, x.hi, y.lo];
  } catch {
    return null;
  }
}

function sampleRange(lo: number, hi: number, visit: (v: number) => void): void {
  for (let i = 0; i <= SAMPLES; i++) visit(plotValue(i / SAMPLES, [lo, hi]));
}

function pushFiniteEval(out: number[], fn: EvalFunction, scope: Record<string, number>): void {
  try {
    const v = fn.evaluate(scope);
    if (typeof v === "number" && Number.isFinite(v)) out.push(v);
  } catch {
    // Divide-by-zero, domain errors, etc. — skip.
  }
}

function padRange(values: number[]): { lo: number; hi: number } {
  const range = plotRange(values);
  if (!range) return { lo: -1, hi: 1 };
  let [lo, hi] = range;
  const pad = hi * Y_PAD_FRAC - lo * Y_PAD_FRAC;
  if (Number.isFinite(lo - pad)) lo -= pad;
  if (Number.isFinite(hi + pad)) hi += pad;
  return { lo, hi };
}
