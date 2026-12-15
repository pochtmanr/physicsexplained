export interface Dot {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
}

export interface DotPath {
  opacity: string;
  d: string;
}

const f = (n: number) => String(Math.round(n * 10) / 10);
/** Radii are fractions of a unit: keep two decimals. */
const g = (n: number) => String(Math.round(n * 100) / 100);

/**
 * Draws many dots as a few `<path>`s, one per opacity step, instead of one
 * `<circle>` each. A figure of a thousand dots becomes a handful of elements,
 * which keeps the page's DOM small. Dots keep their order within a step;
 * across steps the fainter ones are drawn first.
 */
export function dotPaths(dots: readonly Dot[], steps = 10): DotPath[] {
  const buckets = new Map<number, string[]>();
  for (const { cx, cy, r, opacity } of dots) {
    if (opacity <= 0 || r <= 0) continue;
    const step = Math.max(1, Math.round(Math.min(opacity, 1) * steps));
    const d = `M${f(cx - r)} ${f(cy)}a${g(r)} ${g(r)} 0 1 0 ${g(2 * r)} 0a${g(r)} ${g(r)} 0 1 0 ${g(-2 * r)} 0`;
    const list = buckets.get(step);
    if (list) list.push(d);
    else buckets.set(step, [d]);
  }
  return [...buckets.entries()]
    .sort(([a], [b]) => a - b)
    .map(([step, parts]) => ({ opacity: (step / steps).toFixed(2), d: parts.join("") }));
}
