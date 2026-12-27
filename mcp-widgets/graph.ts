import type { GraphView } from "@/lib/mcp/widgets/views";
import { formatPlotNumber as fmt, plotFraction, plotPath, plotRange, plotValue, scalePlotValue, scaledPlotTicks, unscalePlotValue } from "@/lib/plots/geometry";
import { el, svg } from "./dom";

// Colour and dash both distinguish a curve, including in monochrome.
const STROKES = ["var(--plot-1)", "var(--plot-2)", "var(--plot-3)", "var(--plot-4)"];
const DASHES = ["", "6 4", "2 4", "10 4 2 4"];
let sequence = 0;

/** Container-sized SVG: labels keep their CSS-pixel size rather than shrinking on phones. */
export function renderGraph(view: GraphView, signal?: AbortSignal): HTMLElement {
  const card = el("article", "card");
  if (view.title) card.append(el("header", "head", el("h1", "title", view.title)));
  const finite = view.series.flatMap((s) => s.points).filter((p): p is [number, number] =>
    p[1] !== null && Number.isFinite(scalePlotValue(p[0], view.xScale)) && Number.isFinite(scalePlotValue(p[1], view.yScale)));
  const xRange = plotRange(finite.map((p) => scalePlotValue(p[0], view.xScale)));
  const yRange = plotRange(finite.map((p) => scalePlotValue(p[1], view.yScale)));
  if (!xRange || !yRange) {
    card.append(el("p", "lead", view.labels.noData));
    return card;
  }

  const viewport = el("div", "chart-viewport");
  const chart = svg("svg", { class: "chart", role: "img", direction: "ltr" });
  const descriptionId = `plot-description-${++sequence}`;
  const clipId = `plot-clip-${sequence}`;
  chart.setAttribute("aria-label", view.title || view.series.map((s) => s.label).join(", "));
  chart.setAttribute("aria-describedby", descriptionId);
  const description = el("p", "plot-description", view.labels.sampledData);
  description.id = descriptionId;
  const readout = el("output", "readout", "\u00a0");
  // Rewritten on every move of the pointer; read on focus, not announced each time.
  readout.setAttribute("aria-live", "off");
  const reference = view.series.find((s) => s.points.length > 0)!.points;
  const scrub = el("input", "sample-range");
  scrub.type = "range";
  scrub.min = "0";
  scrub.max = String(reference.length - 1);
  scrub.step = "1";
  scrub.value = "0";
  scrub.setAttribute("aria-label", view.labels.inspectSamples);
  const controls = el("label", "sample-control", el("span", "muted", view.labels.inspectSamples), scrub);
  viewport.append(chart);
  card.append(viewport, controls, readout, description);

  let width = 640;
  let selected: number | null = null;
  let marker: SVGLineElement;
  let dot: SVGCircleElement;
  let px: (value: number) => number;
  let py: (value: number) => number;
  let left = 0;
  let plotWidth = 0;
  let currentX = xRange;

  const inspect = (index: number) => {
    const sampleIndex = Math.min(reference.length - 1, Math.max(0, index));
    selected = sampleIndex;
    scrub.value = String(selected);
    const [x, y] = reference[selected];
    const values = view.series.map((series) => {
      // Each curve may have a different sample grid; do not reuse another curve's index.
      const point = view.kind === "parametric" ? series.points[sampleIndex] : series.points.reduce<[number, number | null] | undefined>(
        (best, point) => !best || Math.abs(point[0] - x) < Math.abs(best[0] - x) ? point : best, undefined);
      return `${series.label}: ${fmt(point?.[1] ?? NaN)}`;
    });
    readout.textContent = `${view.xLabel || "x"} = ${fmt(x)} · ${values.join(" · ")}`;
    scrub.setAttribute("aria-valuetext", readout.textContent);
    const valid = y !== null && Number.isFinite(px(x)) && Number.isFinite(py(y));
    marker.setAttribute("visibility", valid && view.kind === "function" ? "visible" : "hidden");
    dot.setAttribute("visibility", valid ? "visible" : "hidden");
    if (valid) {
      marker.setAttribute("x1", String(px(x)));
      marker.setAttribute("x2", String(px(x)));
      dot.setAttribute("cx", String(px(x)));
      dot.setAttribute("cy", String(py(y)));
    }
  };

  const draw = () => {
    const height = Math.min(380, Math.max(260, width * 0.56));
    let xr: [number, number] = [...xRange];
    let yr: [number, number] = [...yRange];
    const yTicks = scaledPlotTicks(yr, view.yScale, 5);
    const gutter = Math.max(...yTicks.map((n) => fmt(unscalePlotValue(n, view.yScale)).length), 1) * 7;
    const pad = { left: Math.max(44, gutter + (view.yLabel ? 32 : 12)), right: 30, top: 20, bottom: view.xLabel ? 52 : 32 };
    plotWidth = Math.max(1, width - pad.left - pad.right);
    const plotHeight = height - pad.top - pad.bottom;
    left = pad.left;
    if (view.kind === "parametric" && view.xScale !== "log" && view.yScale !== "log") {
      // Equal physical scales: a circle remains a circle at every container width.
      const halfX = xr[1] / 2 - xr[0] / 2;
      const halfY = yr[1] / 2 - yr[0] / 2;
      const unit = Math.max(halfX / plotWidth, halfY / plotHeight) * 1.08;
      const cx = xr[0] / 2 + xr[1] / 2;
      const cy = yr[0] / 2 + yr[1] / 2;
      const expanded = [cx - unit * plotWidth, cx + unit * plotWidth, cy - unit * plotHeight, cy + unit * plotHeight];
      if (expanded.every(Number.isFinite) && expanded[0] < expanded[1] && expanded[2] < expanded[3]) {
        xr = [expanded[0], expanded[1]];
        yr = [expanded[2], expanded[3]];
      }
    }
    currentX = xr;
    const sx = (value: number) => pad.left + plotFraction(value, xr) * plotWidth;
    const sy = (value: number) => height - pad.bottom - plotFraction(value, yr) * plotHeight;
    px = (value) => sx(scalePlotValue(value, view.xScale));
    py = (value) => sy(scalePlotValue(value, view.yScale));
    chart.setAttribute("viewBox", `0 0 ${width} ${height}`);
    chart.setAttribute("width", String(width));
    chart.setAttribute("height", String(height));
    chart.replaceChildren();
    const defs = svg("defs", {});
    const clip = svg("clipPath", { id: clipId });
    clip.append(svg("rect", { x: pad.left, y: pad.top, width: plotWidth, height: plotHeight }));
    defs.append(clip);
    chart.append(defs);
    for (const x of scaledPlotTicks(xr, view.xScale, Math.max(2, Math.floor(plotWidth / 90)))) {
      chart.append(svg("line", { x1: sx(x), x2: sx(x), y1: pad.top, y2: height - pad.bottom, class: x === 0 && view.xScale !== "log" ? "axis" : "grid" }));
      chart.append(svg("text", { x: sx(x), y: height - pad.bottom + 18, class: "tick", "text-anchor": "middle" }, fmt(unscalePlotValue(x, view.xScale))));
    }
    for (const y of scaledPlotTicks(yr, view.yScale, 5)) {
      chart.append(svg("line", { x1: pad.left, x2: width - pad.right, y1: sy(y), y2: sy(y), class: y === 0 && view.yScale !== "log" ? "axis" : "grid" }));
      chart.append(svg("text", { x: pad.left - 8, y: sy(y) + 4, class: "tick", "text-anchor": "end" }, fmt(unscalePlotValue(y, view.yScale))));
    }
    chart.append(svg("rect", { x: pad.left, y: pad.top, width: plotWidth, height: plotHeight, class: "frame" }));
    // Axis titles are HTML below the drawing: long units and Hebrew wrap without clipping.
    view.series.forEach((series, index) => {
      const path = svg("path", { d: plotPath(series.points, px, py, new Set(series.breaks)), class: "curve", stroke: STROKES[index % 4], "stroke-dasharray": DASHES[index % 4], "clip-path": `url(#${clipId})` });
      chart.append(path);
    });
    marker = svg("line", { y1: pad.top, y2: height - pad.bottom, class: "marker", visibility: "hidden" });
    dot = svg("circle", { r: 4, class: "sample-dot", visibility: "hidden" });
    chart.append(marker, dot);
    if (selected !== null) inspect(selected);
  };
  draw();
  if (view.xLabel || view.yLabel || view.xScale === "log" || view.yScale === "log") {
    const axes = el("div", "axis-titles");
    if (view.xLabel || view.xScale === "log") axes.append(el("span", "", `x: ${view.xLabel || "x"}${view.xScale === "log" ? " (log₁₀)" : ""}`));
    if (view.yLabel || view.yScale === "log") axes.append(el("span", "", `y: ${view.yLabel || "y"}${view.yScale === "log" ? " (log₁₀)" : ""}`));
    viewport.append(axes);
  }
  scrub.addEventListener("input", () => inspect(Number(scrub.value)));
  chart.addEventListener("pointermove", (event) => {
    if (view.kind !== "function") return;
    const box = chart.getBoundingClientRect();
    if (!box.width) return;
    const fraction = ((event.clientX - box.left) / box.width * width - left) / plotWidth;
    if (fraction < 0 || fraction > 1) return;
    const x = unscalePlotValue(plotValue(fraction, currentX), view.xScale);
    let nearest = 0;
    reference.forEach((point, index) => { if (Math.abs(point[0] - x) < Math.abs(reference[nearest][0] - x)) nearest = index; });
    inspect(nearest);
  });

  if (view.series.length > 1) {
    const legend = el("ul", "legend");
    view.series.forEach((series, index) => {
      const swatch = svg("svg", { viewBox: "0 0 28 8", class: "swatch", "aria-hidden": "true" });
      swatch.append(svg("line", { x1: 0, x2: 28, y1: 4, y2: 4, class: "curve", stroke: STROKES[index % 4], "stroke-dasharray": DASHES[index % 4] }));
      legend.append(el("li", "", swatch, series.label));
    });
    card.append(legend);
  }
  const details = el("details", "note data-table", el("summary", "", view.labels.viewData));
  details.addEventListener("toggle", () => {
    if (!details.open || details.querySelector("table")) return;
    view.series.forEach((series) => {
      const table = el("table", "samples");
      table.append(el("caption", "", series.label));
      const xHead = el("th", "", view.xLabel || "x"); xHead.scope = "col";
      const yHead = el("th", "", view.yLabel || "y"); yHead.scope = "col";
      table.append(el("thead", "", el("tr", "", xHead, yHead)));
      table.append(el("tbody", "", ...series.points.map(([x, y]) => el("tr", "", el("td", "", String(x)), el("td", "", y === null || !Number.isFinite(y) ? "—" : String(y))))));
      details.append(el("div", "table-scroll", table));
    });
  });
  card.append(details);

  let observer: ResizeObserver | undefined;
  const measure = (next: number) => {
    const measured = Math.max(240, Math.round(next));
    if (measured === width || next <= 0) return;
    width = measured;
    draw();
  };
  if (typeof ResizeObserver !== "undefined") {
    observer = new ResizeObserver((entries) => { if (entries[0]) measure(entries[0].contentRect.width); });
    observer.observe(viewport);
  }
  const resize = () => measure(viewport.clientWidth);
  window.addEventListener("resize", resize);
  signal?.addEventListener("abort", () => { observer?.disconnect(); window.removeEventListener("resize", resize); }, { once: true });
  return card;
}
