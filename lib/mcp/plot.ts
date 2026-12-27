// Sampling curves for the MCP server's `plot_function`. The expressions come
// from a model, so they pass the same allow-list as the tutor's plots
// (lib/ask/toolset.ts) before anything is evaluated. Pure.

import { compile, parse } from "mathjs";
import { checkSafeExpr } from "@/lib/math/safe-expr";
import { plotFraction, plotValue } from "@/lib/plots/geometry";

// Piecewise curves (`x > 0 ? 1 : 0`) are legitimate, as in the tutor.
const PLOT_EXTRA_NODES = ["ConditionalNode", "RelationalNode"];
const MAX_EXPR = 200;
export const PLOT_SAMPLES = 400;

export type Point = [number, number | null];

export interface PlotSeries {
  label: string;
  points: Point[];
  /** Lift the pen before these sample indices, without inventing measured coordinates. */
  breaks?: number[];
}

export interface CurveSummary {
  label: string;
  min: { at: number; value: number } | null;
  max: { at: number; value: number } | null;
  /** Where the curve crosses zero, to the accuracy of the sampling. */
  zeros: number[];
  /** The curve jumps or runs off to infinity somewhere: its extremes are only those of the samples. */
  discontinuous: boolean;
  /** Where it grows without limit, upwards or downwards; the side has no highest or lowest value then. */
  divergesAt: { up: number | null; down: number | null };
  /** How many zeros there are in all, where `zeros` lists only the first. */
  zeroCount: number;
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

function summarise(label: string, points: Point[], breaks: readonly number[] = []): CurveSummary {
  let min: CurveSummary["min"] = null;
  let max: CurveSummary["max"] = null;
  const zeros: number[] = [];
  let previous: [number, number] | null = null;
  const breakBefore = new Set(breaks);
  for (const [index, [x, y]] of points.entries()) {
    if (breakBefore.has(index)) previous = null;
    if (y === null) {
      previous = null;
      continue;
    }
    if (!min || y < min.value) min = { at: round(x), value: round(y) };
    if (!max || y > max.value) max = { at: round(x), value: round(y) };
    // A stretch that lies on zero counts once, where it begins.
    if (y === 0) {
      if (previous?.[1] !== 0) zeros.push(round(x));
    }
    else if (previous && previous[1] !== 0 && Math.sign(previous[1]) !== Math.sign(y)) {
      const [x0, y0] = previous;
      zeros.push(round(plotValue(plotFraction(0, [y0, y]), [x0, x])));
    }
    previous = [x, y];
  }
  return { label, min, max, zeros: zeros.slice(0, 12), zeroCount: zeros.length, discontinuous: breaks.length > 0, divergesAt: { up: null, down: null } };
}

function checkDomain(domain: readonly [number, number]): string | null {
  const [from, to] = domain;
  if (!Number.isFinite(from) || !Number.isFinite(to) || from >= to) {
    return "The domain must be two numbers, the smaller first.";
  }
  return null;
}

/** A sign change can be a zero or a pole/jump. Refine it before joining the samples. */
function discontinuityBetween(run: Evaluate, scope: Record<string, number>, variable: string, a: [number, number], b: [number, number]): number | null {
  if (a[1] === 0 || b[1] === 0 || Math.sign(a[1]) === Math.sign(b[1])) return null;
  let [lo, hi] = [a[0], b[0]];
  let lowY = a[1];
  const tolerance = Math.max(Math.abs(a[1]), Math.abs(b[1])) * 1e-6;
  if (Math.min(Math.abs(a[1]), Math.abs(b[1])) <= tolerance) return null;
  for (let i = 0; i < 28; i++) {
    const midpoint = plotValue(0.5, [lo, hi]);
    let value: number | null;
    try { value = run({ ...scope, [variable]: midpoint }); } catch { return midpoint; }
    if (value === null) return midpoint;
    if (value === 0 || Math.abs(value) <= tolerance) return null;
    if (Math.sign(value) === Math.sign(lowY)) { lo = midpoint; lowY = value; }
    else hi = midpoint;
  }
  // The interval converged without approaching zero: leave a break rather
  // than drawing a fictitious zero through an off-grid singularity or jump.
  return plotValue(0.5, [lo, hi]);
}

/**
 * Whether the curve grows without limit beside the sample at `index`. The
 * neighbourhood is looked at closer and closer: at a pole, or beside log 0,
 * each step finds a value higher by as much as the last one or more; at an
 * ordinary peak, however narrow, the gain dies away.
 */
function growsBeside(f: (x: number) => number | null, points: readonly Point[], index: number, sign: 1 | -1): boolean {
  let lo = points[Math.max(0, index - 1)][0];
  let hi = points[Math.min(points.length - 1, index + 1)][0];
  const start = sign * points[index][1]!;
  // The sample may sit on the pole itself: walk up to it from either side.
  const [x] = points[index];
  for (const edge of [lo, hi]) {
    if (edge === x) continue;
    const steps = [0, 1, 2, 3, 4].map((k) => f(x + (edge - x) / 20 ** k));
    if (steps.some((y) => y === null)) continue;
    const gains = steps.slice(1).map((y, k) => sign * (y! - steps[k]!));
    if (gains[3] > 0 && gains[3] > gains[2] * 0.5 && sign * steps[4]! > sign * steps[0]! + Math.abs(steps[0]!) * 0.05) return true;
  }
  const peaks: number[] = [];
  for (let step = 0; step < 6; step++) {
    let best = -Infinity;
    let at = 0;
    for (let i = 0; i <= 40; i++) {
      const y = f(lo + ((hi - lo) * i) / 40);
      if (y !== null && sign * y > best) [best, at] = [sign * y, i];
    }
    if (best === -Infinity) return false;
    // Landed on the pole itself, to the last digit.
    if (best > (Math.abs(start) || 1) * 1e10) return true;
    peaks.push(best);
    const width = (hi - lo) / 40;
    const centre = lo + width * at;
    [lo, hi] = [Math.max(lo, centre - width), Math.min(hi, centre + width)];
  }
  const gain = peaks.slice(1).map((p, i) => p - peaks[i]);
  const [before, last] = gain.slice(-2);
  return last > 0 && last > before * 0.5 && peaks.at(-1)! > start + Math.abs(start) * 0.05;
}

/** The summary of y = f(x), with a side that grows without limit said to do so. */
function summariseFunction(label: string, points: Point[], breaks: readonly number[], f: (x: number) => number | null): CurveSummary {
  const summary = summarise(label, points, breaks);
  for (const [side, sign] of [["max", 1], ["min", -1]] as const) {
    let index = -1;
    points.forEach(([, y], i) => {
      if (y !== null && (index < 0 || sign * y > sign * points[index][1]!)) index = i;
    });
    if (index < 0 || !growsBeside(f, points, index, sign)) continue;
    summary.divergesAt[sign === 1 ? "up" : "down"] = round(points[index][0]);
    summary.discontinuous = true;
    summary[side] = null;
    // A sample that fell on the pole itself would flatten the rest of the graph.
    const beside = Math.max(...[index - 1, index + 1].map((i) => Math.abs(points[i]?.[1] ?? 0)));
    if (beside > 0 && Math.abs(points[index][1]!) > beside * 1e3) points[index] = [points[index][0], null];
  }
  return summary;
}

export interface FunctionPlot {
  curves: readonly { expr: string; label?: string }[];
  variable: string;
  domain: readonly [number, number];
  params?: Readonly<Record<string, number>>;
  sampling?: "linear" | "log";
}

/** y = f(variable) for each curve, sampled evenly over the domain. */
export function sampleFunctions(plot: FunctionPlot): PlotResult {
  const bad = checkDomain(plot.domain);
  if (bad) return { ok: false, reason: bad };
  const [from, to] = plot.domain;
  if (plot.sampling === "log" && from <= 0) return { ok: false, reason: "A logarithmic x axis needs a positive domain." };
  const params = plot.params ?? {};
  const series: PlotSeries[] = [];
  const summary: CurveSummary[] = [];
  for (const curve of plot.curves) {
    const compiled = compileSafe(curve.expr);
    if (!compiled.ok) return compiled;
    const failed = probe(compiled.run, curve.expr, { ...params, [plot.variable]: plotValue(0.5, plot.domain) });
    if (failed) return { ok: false, reason: failed };
    const points: Point[] = [];
    const breaks: number[] = [];
    for (let i = 0; i <= PLOT_SAMPLES; i++) {
      const fraction = i / PLOT_SAMPLES;
      const x = plot.sampling === "log"
        ? (i === 0 ? from : i === PLOT_SAMPLES ? to : 10 ** plotValue(fraction, [Math.log10(from), Math.log10(to)]))
        : plotValue(fraction, plot.domain);
      let y: number | null = null;
      try {
        y = compiled.run({ ...params, [plot.variable]: x });
      } catch {
        // A point where the expression has no value is a gap in the curve.
      }
      const previous = points.at(-1);
      if (previous && previous[1] !== null && y !== null) {
        const gap = discontinuityBetween(compiled.run, params, plot.variable, [previous[0], previous[1]], [x, y]);
        if (gap !== null) breaks.push(points.length);
      }
      // Preserve the data's precision. Rounding close large x values can collapse
      // an entire valid domain into one point; summaries are rounded separately.
      points.push([x, y]);
    }
    const label = curve.label?.trim() || curve.expr;
    const at = (x: number): number | null => {
      try {
        return compiled.run({ ...params, [plot.variable]: x });
      } catch {
        return null;
      }
    };
    summary.push(summariseFunction(label, points, breaks, at));
    series.push({ label, points, ...(breaks.length ? { breaks } : {}) });
  }
  return { ok: true, kind: "function", series, summary };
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
    const failed = probe(one.run, expr, { ...params, [plot.variable]: plotValue(0.5, plot.domain) });
    if (failed) return { ok: false, reason: failed };
    compiled.push(one.run);
  }
  const points: Point[] = [];
  const breaks: number[] = [];
  let gap = false;
  for (let i = 0; i <= PLOT_SAMPLES; i++) {
    const t = plotValue(i / PLOT_SAMPLES, plot.domain);
    let x: number | null = null;
    let y: number | null = null;
    try {
      x = compiled[0]({ ...params, [plot.variable]: t });
      y = compiled[1]({ ...params, [plot.variable]: t });
    } catch {
      // A gap, as above.
    }
    // A point needs both coordinates; without x there is nowhere to put it.
    if (x === null) { gap = true; continue; }
    if (gap && points.length) breaks.push(points.length);
    points.push([x, y]);
    gap = false;
  }
  const label = plot.label?.trim() || `(${plot.x}, ${plot.y})`;
  // Zeros and extrema of y against x mean little on a closed curve: report the extent only.
  const summary = { ...summarise(label, points), discontinuous: false };
  return { ok: true, kind: "parametric", series: [{ label, points, ...(breaks.length ? { breaks } : {}) }], summary: [{ ...summary, zeros: [] }] };
}
