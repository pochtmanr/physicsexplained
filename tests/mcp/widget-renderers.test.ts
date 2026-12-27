import { afterEach, describe, expect, it, vi } from "vitest";
import katex from "katex";
import { renderGraph } from "@/mcp-widgets/graph";
import { renderEquation } from "@/mcp-widgets/equation";
import { renderFigure } from "@/mcp-widgets/figure";
import { applyHostLayout } from "@/mcp-widgets/host-layout";
import { widgetLabels } from "@/lib/mcp/widgets/labels";
import type { EquationView, FigureView, GraphView } from "@/lib/mcp/widgets/views";

const graph: GraphView = { type: "graph", dir: "ltr", url: "https://physics.it.com", labels: widgetLabels("en"), kind: "function", title: "Position", xLabel: "t (s)", yLabel: "x (m)", series: [{ label: "position", points: [[-1, 1], [0, null], [1, 1], [2, 4]] }] };
const figure: FigureView = { type: "figure", kind: "figure", dir: "ltr", url: "https://physics.it.com/topic", labels: widgetLabels("en"), title: "Pendulum", caption: "Motion", articleTitle: "Pendulum", embedUrl: "https://physics.it.com/en/embed/figure/pendulum" };
const host = { theme: "dark" as const, frameDomains: ["https://physics.it.com"], toggleFullscreen: null, openLink: vi.fn() };

afterEach(() => { document.body.replaceChildren(); vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers(); });

describe("responsive MCP graph", () => {
  it("renders logarithmic axes and breaks at nonpositive coordinates", () => {
    const controller = new AbortController();
    const card = renderGraph({ ...graph, yScale: "log", series: [{ label: "power", points: [[0, 1], [1, 10], [2, -1], [3, 100]] }] }, controller.signal);
    expect(card.textContent).toContain("log₁₀");
    expect(card.querySelector("path.curve")!.getAttribute("d")!.match(/M/g)).toHaveLength(2);
    expect(card.querySelector("path.curve")!.getAttribute("d")).not.toMatch(/NaN|Infinity/);
    controller.abort();
  });
  it("redraws at the container width, preserves gaps and disposes its observer", () => {
    let notify: ResizeObserverCallback = () => {};
    const disconnect = vi.fn();
    vi.stubGlobal("ResizeObserver", class { constructor(cb: ResizeObserverCallback) { notify = cb; } observe() {} disconnect = disconnect; });
    const controller = new AbortController();
    const card = renderGraph(graph, controller.signal);
    document.body.append(card);
    notify([{ contentRect: { width: 300 } } as ResizeObserverEntry], {} as ResizeObserver);
    const chart = card.querySelector("svg.chart")!;
    expect(chart.getAttribute("viewBox")).toBe("0 0 300 260");
    expect(card.querySelector("path.curve")!.getAttribute("d")!.match(/M/g)).toHaveLength(2);
    expect(chart.querySelector("clipPath")).not.toBeNull();
    controller.abort();
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it("exposes readable samples and an exact data table without pointer input", () => {
    const controller = new AbortController();
    const card = renderGraph(graph, controller.signal);
    document.body.append(card);
    const range = card.querySelector("input")!;
    range.value = "3";
    range.dispatchEvent(new Event("input"));
    expect(range.getAttribute("aria-valuetext")).toContain("t (s) = 2");
    expect(card.querySelector("output")!.textContent).toContain("position: 4");
    const details = card.querySelector("details")!;
    details.open = true;
    details.dispatchEvent(new Event("toggle"));
    expect(details.querySelectorAll("tbody tr")).toHaveLength(4);
    expect(details.querySelector("th")!.getAttribute("scope")).toBe("col");
    controller.abort();
  });

  it("handles empty and non-finite series with the localized empty state", () => {
    const card = renderGraph({ ...graph, labels: widgetLabels("he"), series: [{ label: "empty", points: [[0, Infinity], [NaN, 1]] }] });
    expect(card.querySelector(".lead")!.textContent).toBe(widgetLabels("he").noData);
    expect(card.querySelector("svg")).toBeNull();
  });

  it("keeps equal parametric scales after a narrow resize", () => {
    let notify: ResizeObserverCallback = () => {};
    vi.stubGlobal("ResizeObserver", class { constructor(cb: ResizeObserverCallback) { notify = cb; } observe() {} disconnect() {} });
    const controller = new AbortController();
    const card = renderGraph({ ...graph, kind: "parametric", series: [{ label: "circle", points: [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0]] }] }, controller.signal);
    notify([{ contentRect: { width: 320 } } as ResizeObserverEntry], {} as ResizeObserver);
    const coordinates = [...card.querySelector("path.curve")!.getAttribute("d")!.matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
    const dx = Math.abs(coordinates[0][0] - coordinates[2][0]);
    const dy = Math.abs(coordinates[1][1] - coordinates[3][1]);
    expect(dx).toBeCloseTo(dy, 1);
    controller.abort();
  });
});

describe("MCP equation", () => {
  it("keeps MathML, a focusable LTR formula, and a copy control outside its scroll area", () => {
    const tex = "\\int_0^1 \\frac{x^2}{\\sqrt{x+1}}\\,dx";
    const view: EquationView = { type: "equation", dir: "rtl", url: "https://physics.it.com", labels: widgetLabels("he"), name: "Integral", kind: null, tex, formulaHtml: katex.renderToString(tex, { displayMode: true }), whatItSolves: [], validity: null, symbols: [], forms: [], notes: [], topics: [] };
    const card = renderEquation(view);
    const formula = card.querySelector<HTMLElement>(".formula-scroll")!;
    expect(formula.tabIndex).toBe(0);
    expect(formula.dir).toBe("ltr");
    expect(formula.querySelector("math")).not.toBeNull();
    expect(formula.querySelector("button")).toBeNull();
    expect(card.querySelector("button")!.textContent).toBe(widgetLabels("he").copyTex);
  });
});

describe("host layout and figure lifetime", () => {
  it("transitions from fixed to flexible dimensions and applies safe insets", () => {
    const root = document.createElement("div");
    applyHostLayout(root, { containerDimensions: { width: 320, height: 240 }, safeAreaInsets: { top: 4, bottom: 8, left: 0, right: 0 } });
    expect(root.style.height).toBe("240px");
    expect(root.style.getPropertyValue("--safe-bottom")).toBe("8px");
    applyHostLayout(root, { containerDimensions: { maxWidth: 500, maxHeight: 600 } });
    expect(root.style.width).toBe("");
    expect(root.style.height).toBe("");
    expect(root.style.maxWidth).toBe("500px");
    expect(root.style.maxHeight).toBe("600px");
    applyHostLayout(root, { theme: "dark" });
    expect(root.style.maxHeight).toBe("600px");
  });

  it("removes a live iframe and all pending timers on replacement", () => {
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", undefined);
    const removed = vi.spyOn(window, "removeEventListener");
    const controller = new AbortController();
    const card = renderFigure(figure, host, controller.signal);
    document.body.append(card);
    expect(card.querySelector("iframe")).not.toBeNull();
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    controller.abort();
    expect(card.querySelector("iframe")).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
    expect(removed).toHaveBeenCalledWith("message", expect.any(Function));
  });

  it("shows a link fallback when nested frames are unavailable", () => {
    const card = renderFigure(figure, { ...host, frameDomains: [] });
    expect(card.querySelector("iframe")).toBeNull();
    expect(card.textContent).toContain(figure.labels.frameBlocked);
    expect(card.querySelector("a")!.href).toBe(figure.embedUrl);
  });
});
