/** Shared, DOM-free geometry for scientific plots. Values stay in physical units. */
export type PlotPoint = readonly [number, number | null];
export type PlotRange = readonly [number, number];
export type PlotScale = "linear" | "log";

export const scalePlotValue = (value: number, scale: PlotScale = "linear"): number =>
  scale === "log" ? (value > 0 ? Math.log10(value) : NaN) : value;

export const unscalePlotValue = (value: number, scale: PlotScale = "linear"): number =>
  scale === "log" ? 10 ** value : value;

/** Tick positions in transformed coordinates; logarithmic axes prefer whole decades. */
export function scaledPlotTicks(range: PlotRange, scale: PlotScale = "linear", target = 5): number[] {
  if (scale === "linear" || range[1] - range[0] < 1) return plotTicks(range, target);
  const step = Math.max(1, Math.ceil((range[1] - range[0]) / Math.max(2, target)));
  const ticks: number[] = [];
  for (let exponent = Math.ceil(range[0] / step) * step; exponent <= range[1] && ticks.length < 24; exponent += step) {
    if (Number.isFinite(10 ** exponent) && 10 ** exponent > 0) ticks.push(exponent);
  }
  return ticks;
}

export function formatPlotNumber(value: number): string {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  const magnitude = Math.abs(value);
  return magnitude >= 1e5 || magnitude < 1e-3
    ? value.toExponential(2).replace("e+", "e")
    : String(Number(value.toPrecision(5)));
}

export function plotRange(values: Iterable<number>): [number, number] | null {
  let lo = Infinity;
  let hi = -Infinity;
  for (const value of values) {
    if (!Number.isFinite(value)) continue;
    lo = Math.min(lo, value);
    hi = Math.max(hi, value);
  }
  if (lo === Infinity) return null;
  if (lo === hi) {
    const pad = lo === 0 ? 1 : Math.abs(lo) * 0.05 || Number.MIN_VALUE;
    return [Number.isFinite(lo - pad) ? lo - pad : lo, Number.isFinite(hi + pad) ? hi + pad : hi];
  }
  return [lo, hi];
}

/** Avoid overflow in (value - lo) / (hi - lo), even across ±1e308. */
export function plotFraction(value: number, [lo, hi]: PlotRange): number {
  const scale = Math.max(Math.abs(lo), Math.abs(hi)) || 1;
  return (value / scale - lo / scale) / (hi / scale - lo / scale);
}

export function plotValue(fraction: number, [lo, hi]: PlotRange): number {
  return lo * (1 - fraction) + hi * fraction;
}

/** Bounded tick generation: no additive loops that can stall at floating-point limits. */
export function plotTicks([lo, hi]: PlotRange, target = 5): number[] {
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo >= hi) return [];
  const count = Number.isFinite(target) ? Math.min(20, Math.max(2, Math.round(target))) : 5;
  const raw = hi / count - lo / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((multiple) => multiple * power).find((candidate) => candidate >= raw);
  if (!step || !Number.isFinite(step)) return [lo, hi];
  const start = Math.ceil(lo / step) * step;
  const ticks: number[] = [];
  for (let i = 0; i <= count + 1; i++) {
    const value = start + i * step;
    if (!Number.isFinite(value) || value > hi) break;
    if (value < lo || value === ticks.at(-1)) continue;
    ticks.push(Math.abs(value) < step * 1e-9 ? 0 : value);
  }
  return ticks.length ? ticks : [lo, hi];
}

/** Invalid samples explicitly lift the pen; curves never bridge a known domain gap. */
export function plotPath(points: readonly PlotPoint[], x: (value: number) => number, y: (value: number) => number, breakBefore?: ReadonlySet<number>): string {
  let path = "";
  let pen = false;
  for (const [index, [px, py]] of points.entries()) {
    if (breakBefore?.has(index)) pen = false;
    if (py === null || !Number.isFinite(px) || !Number.isFinite(py)) {
      pen = false;
      continue;
    }
    const sx = x(px);
    const sy = y(py);
    if (!Number.isFinite(sx) || !Number.isFinite(sy)) { pen = false; continue; }
    path += `${pen ? "L" : "M"}${sx.toFixed(2)} ${sy.toFixed(2)}`;
    pen = true;
  }
  return path;
}
