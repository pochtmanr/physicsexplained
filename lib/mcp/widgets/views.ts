// What the server sends the widget, in the tool result's `_meta` under
// VIEW_META_KEY (the model does not read `_meta`). Shared by the tools and by
// the widget sources in mcp-widgets/, so no server-only imports here.

export const VIEW_META_KEY = "physics/view";

interface ViewBase {
  dir: "ltr" | "rtl";
  /** The page this came from. */
  url: string;
  labels: Record<string, string>;
}

export interface EquationView extends ViewBase {
  type: "equation";
  name: string;
  kind: string | null;
  tex: string;
  /** The formula as KaTeX HTML, display style. */
  formulaHtml: string;
  whatItSolves: string;
  validity: string | null;
  symbols: { html: string; meaning: string; unit: string; valueHtml: string | null }[];
  forms: { html: string; tex: string }[];
  notes: { title: string; text: string }[];
  topics: { title: string; url: string }[];
}

export interface GraphView extends ViewBase {
  type: "graph";
  kind: "function" | "parametric";
  title: string;
  xLabel: string;
  yLabel: string;
  series: { label: string; points: [number, number | null][] }[];
}

export interface TimelineView extends ViewBase {
  type: "timeline";
  title: string;
  subtitle: string;
  events: { when: string; year: number | null; title: string; text: string }[];
}

/** A live figure or playground of the site, framed from its chrome-free page. */
export interface FigureView extends ViewBase {
  type: "figure";
  kind: "figure" | "playground";
  title: string;
  /** "FIG.03c" as printed in the article, when the figure is numbered. */
  figLabel: string | null;
  caption: string;
  /** The page to frame; the widget adds `?theme=`. The host's CSP (`frameDomains`) decides whether it loads. */
  embedUrl: string;
  /** The article the figure belongs to; null for a playground (`url` is then its page). */
  articleTitle: string | null;
}

export type WidgetView = EquationView | GraphView | TimelineView | FigureView;
