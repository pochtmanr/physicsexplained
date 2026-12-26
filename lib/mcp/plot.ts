// Sampling curves for the MCP server's `plot_function`. The expressions come
// from a model, so they pass the same allow-list as the tutor's plots
// (lib/ask/toolset.ts) before anything is evaluated. Pure.

import { compile, parse } from "mathjs";
import { checkSafeExpr } from "@/lib/math/safe-expr";

// Piecewise curves (`x > 0 ? 1 : 0`) are legitimate, as in the tutor.
const PLOT_EXTRA_NODES = ["ConditionalNode", "RelationalNode"];
const MAX_EXPR = 200;
export const PLOT_SAMPLES = 400;

export type Point = [number, number | null];

export interface PlotSeries {
  label: string;
  points: Point[];
}

export interface CurveSummary {
  label: string;
  min: { at: number; value: number } | null;
  max: { at: number; value: number } | null;
  /** Where the curve crosses zero, to the accuracy of the sampling. */
  zeros: number[];
}

export type PlotResult =
  | { ok: true; kind: "function" | "parametric"; series: PlotSeries[]; summary: CurveSummary[] }
  | { ok: false; reason: string };

type Evaluate = (scope: Record<string, number>) => number | null;

// Names mathjs gives a value to by itself. Anything else must be the variable or a parameter.
const BUILT_IN = new Set(["pi", "e", "tau", "Infinity"]);

/** The first name an expression reads that has no value, or null. */
function unsetName(expr: string, scope: Record<string, number>): string | null {
  let found: string | null = null;
  parse(expr).traverse((node, path, parent) => {
    if (found || node.type !== "SymbolNode") return;
    if (parent?.type === "FunctionNode" && path === "fn") return;
    const name = (node as unknown as { name: string }).name;
    if (!(name in scope) && !BUILT_IN.has(name)) found = name;
  });
  return found;
}

function compileSafe(expr: string): { ok: true; run: Evaluate } | { ok: false; reason: string } {
  if (expr.length > MAX_EXPR) return { ok: false, reason: `Expression too long (${MAX_EXPR} characters at most).` };
  let code: { evaluate: (scope: Record<string, number>) => unknown };
  try {
    const root = parse(expr);
    const safe = checkSafeExpr(root, { extraNodeTypes: PLOT_EXTRA_NODES });
    if (!safe.ok) {
      return {
        ok: false,
        reason: `"${expr}" uses ${safe.reason}. Use numbers, + - * / ^ and functions such as sin, cos, exp, log, sqrt, abs.`,
      };
    }
    code = compile(expr);
  } catch (err) {
    return { ok: false, reason: `Cannot read "${expr}": ${(err as Error).message}` };
  }
  return {
    ok: true,
    run: (scope) => {
      const value = code.evaluate({ ...scope });
      return typeof value === "number" && Number.isFinite(value) ? value : null;
    },
  };
}

/** Evaluate once at mid-range, so a mistake comes back as something the caller can fix. */
function probe(run: Evaluate, expr: string, scope: Record<string, number>): string | null {
  // Checked by name first: mathjs reads a bare "gamma" or "beta" as its own function.
  const unset = unsetName(expr, scope);
  if (unset) {
    return `"${expr}" names "${unset}", which has no value. Write the number in, or pass it in params, e.g. {"${unset}": 0.1}.`;
  }
  try {
    run(scope);
    return null;
  } catch (err) {
    return `Cannot evaluate "${expr}": ${(err as Error).message ?? ""}`;
  }
}

const round = (value: number) => Number(value.toPrecision(6));

function summarise(label: string, points: Point[]): CurveSummary {
  let min: CurveSummary["min"] = null;
  let max: CurveSummary["max"] = null;
  const zeros: number[] = [];
  let previous: [number, number] | null = null;
  for (const [x, y] of points) {
    if (y === null) {
      previous = null;
      continue;
    }
    if (!min || y < min.value) min = { at: round(x), value: round(y) };
    if (!max || y > max.value) max = { at: round(x), value: round(y) };
    if (y === 0) zeros.push(round(x));
    else if (previous && previous[1] !== 0 && Math.sign(previous[1]) !== Math.sign(y)) {
      const [x0, y0] = previous;
      zeros.push(round(x0 + ((x - x0) * -y0) / (y - y0)));
    }
    previous = [x, y];
  }
  return { label, min, max, zeros: zeros.slice(0, 12) };
}

function checkDomain(domain: readonly [number, number]): string | null {
  const [from, to] = domain;
  if (!Number.isFinite(from) || !Number.isFinite(to) || from >= to) {
    return "The domain must be two numbers, the smaller first.";
  }
  return null;
}

export interface FunctionPlot {
  curves: readonly { expr: string; label?: string }[];
  variable: string;
  domain: readonly [number, number];
  params?: Readonly<Record<string, number>>;
}

/** y = f(variable) for each curve, sampled evenly over the domain. */
export function sampleFunctions(plot: FunctionPlot): PlotResult {
  const bad = checkDomain(plot.domain);
  if (bad) return { ok: false, reason: bad };
  const [from, to] = plot.domain;
  const params = plot.params ?? {};
  const series: PlotSeries[] = [];
  for (const curve of plot.curves) {
    const compiled = compileSafe(curve.expr);
    if (!compiled.ok) return compiled;
    const failed = probe(compiled.run, curve.expr, { ...params, [plot.variable]: (from + to) / 2 });
    if (failed) return { ok: false, reason: failed };
    const points: Point[] = [];
    for (let i = 0; i <= PLOT_SAMPLES; i++) {
      const x = from + ((to - from) * i) / PLOT_SAMPLES;
      let y: number | null = null;
      try {
        y = compiled.run({ ...params, [plot.variable]: x });
      } catch {
        // A point where the expression has no value is a gap in the curve.
      }
      points.push([round(x), y === null ? null : round(y)]);
    }
    series.push({ label: curve.label?.trim() || curve.expr, points });
  }
  return { ok: true, kind: "function", series, summary: series.map((s) => summarise(s.label, s.points)) };
}

export interface ParametricPlot {
  x: string;
  y: string;
  variable: string;
  domain: readonly [number, number];
  params?: Readonly<Record<string, number>>;
  label?: string;
}

/** The curve (x(t), y(t)) as t runs over the domain. */
export function sampleParametric(plot: ParametricPlot): PlotResult {
  const bad = checkDomain(plot.domain);
  if (bad) return { ok: false, reason: bad };
  const [from, to] = plot.domain;
  const params = plot.params ?? {};
  const compiled: Evaluate[] = [];
  for (const expr of [plot.x, plot.y]) {
    const one = compileSafe(expr);
    if (!one.ok) return one;
    const failed = probe(one.run, expr, { ...params, [plot.variable]: (from + to) / 2 });
    if (failed) return { ok: false, reason: failed };
    compiled.push(one.run);
  }
  const points: Point[] = [];
  for (let i = 0; i <= PLOT_SAMPLES; i++) {
    const t = from + ((to - from) * i) / PLOT_SAMPLES;
    let x: number | null = null;
    let y: number | null = null;
    try {
      x = compiled[0]({ ...params, [plot.variable]: t });
      y = compiled[1]({ ...params, [plot.variable]: t });
    } catch {
      // A gap, as above.
    }
    // A point needs both coordinates; without x there is nowhere to put it.
    if (x !== null) points.push([round(x), y === null ? null : round(y)]);
  }
  const label = plot.label?.trim() || `(${plot.x}, ${plot.y})`;
  // Zeros and extrema of y against x mean little on a closed curve: report the extent only.
  const summary = summarise(label, points);
  return { ok: true, kind: "parametric", series: [{ label, points }], summary: [{ ...summary, zeros: [] }] };
}
