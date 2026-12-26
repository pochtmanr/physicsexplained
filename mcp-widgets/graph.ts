import type { GraphView } from "@/lib/mcp/widgets/views";
import { el, svg } from "./dom";

const W = 640;
const H = 360;
const PAD = { left: 56, right: 16, top: 14, bottom: 40 };
// Told apart by colour and by dash, so the curves survive a greyscale print.
const STROKES = ["#2F7A8C", "#C2410C", "#7C3AED", "#15803D"];
const DASHES = ["", "6 4", "2 4", "10 4 2 4"];

/** Round tick values covering [min, max]: steps of 1, 2 or 5 times a power of ten. */
function ticks(min: number, max: number, target = 6): number[] {
  const raw = (max - min) / target;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * power).find((s) => s >= raw) ?? power * 10;
  const out: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max + step * 1e-9; v += step) {
    out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  }
  return out;
}

const fmt = (value: number): string => {
  if (value === 0) return "0";
  const abs = Math.abs(value);
  return abs >= 1e5 || abs < 1e-3 ? value.toExponential(1).replace("e+", "e") : String(Number(value.toPrecision(4)));
};

export function renderGraph(view: GraphView): HTMLElement {
  const card = el("article", "card");
  if (view.title) card.append(el("header", "head", el("h1", "title", view.title)));

  const all = view.series.flatMap((s) => s.points).filter((p): p is [number, number] => p[1] !== null);
  if (all.length === 0) {
    card.append(el("p", "lead", view.labels.noData));
    return card;
  }
  let [x0, x1] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
  let [y0, y1] = [Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
  if (x0 === x1) [x0, x1] = [x0 - 1, x1 + 1];
  if (y0 === y1) [y0, y1] = [y0 - 1, y1 + 1];
  const margin = (y1 - y0) * 0.06;
  [y0, y1] = [y0 - margin, y1 + margin];
  if (view.kind === "parametric") {
    // Equal scales, so a circle is drawn as a circle.
    const scale = Math.max((x1 - x0) / (W - PAD.left - PAD.right), (y1 - y0) / (H - PAD.top - PAD.bottom));
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const halfX = (scale * (W - PAD.left - PAD.right)) / 2;
    const halfY = (scale * (H - PAD.top - PAD.bottom)) / 2;
    [x0, x1, y0, y1] = [cx - halfX, cx + halfX, cy - halfY, cy + halfY];
  }

  const px = (x: number) => PAD.left + ((x - x0) / (x1 - x0)) * (W - PAD.left - PAD.right);
  const py = (y: number) => H - PAD.bottom - ((y - y0) / (y1 - y0)) * (H - PAD.top - PAD.bottom);

  const chart = svg("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img" });
  chart.setAttribute("aria-label", view.title || view.series.map((s) => s.label).join(", "));
  // The plot reads left to right in every language.
  chart.setAttribute("direction", "ltr");

  for (const x of ticks(x0, x1)) {
    chart.append(svg("line", { x1: px(x), x2: px(x), y1: PAD.top, y2: H - PAD.bottom, class: x === 0 ? "axis" : "grid" }));
    chart.append(svg("text", { x: px(x), y: H - PAD.bottom + 16, class: "tick", "text-anchor": "middle" }, fmt(x)));
  }
  for (const y of ticks(y0, y1, 5)) {
    chart.append(svg("line", { x1: PAD.left, x2: W - PAD.right, y1: py(y), y2: py(y), class: y === 0 ? "axis" : "grid" }));
    chart.append(svg("text", { x: PAD.left - 8, y: py(y) + 4, class: "tick", "text-anchor": "end" }, fmt(y)));
  }
  chart.append(svg("rect", { x: PAD.left, y: PAD.top, width: W - PAD.left - PAD.right, height: H - PAD.top - PAD.bottom, class: "frame" }));
  if (view.xLabel) chart.append(svg("text", { x: (PAD.left + W - PAD.right) / 2, y: H - 6, class: "axis-label", "text-anchor": "middle" }, view.xLabel));
  if (view.yLabel) {
    chart.append(svg("text", { x: 14, y: (PAD.top + H - PAD.bottom) / 2, class: "axis-label", "text-anchor": "middle", transform: `rotate(-90 14 ${(PAD.top + H - PAD.bottom) / 2})` }, view.yLabel));
  }

  view.series.forEach((series, index) => {
    let d = "";
    let pen = false;
    for (const [x, y] of series.points) {
      if (y === null) {
        pen = false;
        continue;
      }
      d += `${pen ? "L" : "M"}${px(x).toFixed(1)} ${py(y).toFixed(1)}`;
      pen = true;
    }
    chart.append(svg("path", { d, class: "curve", stroke: STROKES[index % STROKES.length], "stroke-dasharray": DASHES[index % DASHES.length] }));
  });

  // Readout under the pointer: the nearest sample of each curve.
  const readout = el("p", "readout", "\u00a0");
  const marker = svg("line", { y1: PAD.top, y2: H - PAD.bottom, class: "marker", visibility: "hidden" });
  chart.append(marker);
  if (view.kind === "function") {
    const xs = view.series[0].points.map((p) => p[0]);
    const show = (clientX: number) => {
      const box = chart.getBoundingClientRect();
      const x = x0 + (((clientX - box.left) / box.width) * W - PAD.left) / (W - PAD.left - PAD.right) * (x1 - x0);
      if (x < x0 || x > x1) return hide();
      let nearest = 0;
      for (let i = 1; i < xs.length; i++) if (Math.abs(xs[i] - x) < Math.abs(xs[nearest] - x)) nearest = i;
      marker.setAttribute("x1", String(px(xs[nearest])));
      marker.setAttribute("x2", String(px(xs[nearest])));
      marker.setAttribute("visibility", "visible");
      const values = view.series.map((s) => {
        const y = s.points[nearest]?.[1];
        return `${view.series.length > 1 ? `${s.label}: ` : ""}${y === null || y === undefined ? "—" : fmt(y)}`;
      });
      readout.textContent = `${view.xLabel || "x"} = ${fmt(xs[nearest])}   ${values.join("   ")}`;
    };
    const hide = () => {
      marker.setAttribute("visibility", "hidden");
      readout.textContent = "\u00a0";
    };
    chart.addEventListener("pointermove", (e) => show(e.clientX));
    chart.addEventListener("pointerdown", (e) => show(e.clientX));
    chart.addEventListener("pointerleave", hide);
  }

  card.append(chart, readout);
  if (view.series.length > 1) {
    const legend = el("ul", "legend");
    view.series.forEach((series, index) => {
      const swatch = svg("svg", { viewBox: "0 0 28 8", class: "swatch" });
      swatch.append(svg("line", { x1: 0, x2: 28, y1: 4, y2: 4, class: "curve", stroke: STROKES[index % STROKES.length], "stroke-dasharray": DASHES[index % DASHES.length] }));
      const item = el("li", "", series.label);
      item.prepend(swatch);
      legend.append(item);
    });
    card.append(legend);
  }
  return card;
}
