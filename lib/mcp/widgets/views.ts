// What the server sends the widget, in the tool result's `_meta` under
// VIEW_META_KEY (the model does not read `_meta`). Shared by the tools and by
// the widget sources in mcp-widgets/, so no server-only imports here.

export const VIEW_META_KEY = "physics/view";

/** Words, or maths already set as KaTeX HTML by the server. */
export type RichRuns = ({ text: string } | { math: string })[];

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
  whatItSolves: RichRuns;
  validity: RichRuns | null;
  symbols: { html: string; meaning: RichRuns; unit: string; valueHtml: string | null }[];
  forms: { html: string; tex: string }[];
  notes: { title: string; text: RichRuns }[];
  topics: { title: string; url: string }[];
}

export interface GraphView extends ViewBase {
  type: "graph";
  kind: "function" | "parametric";
  title: string;
  xLabel: string;
  yLabel: string;
  xScale?: "linear" | "log";
  yScale?: "linear" | "log";
  series: { label: string; points: [number, number | null][]; breaks?: number[] }[];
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
  caption: string;
  /** The page to frame; the widget adds `?theme=`. The host's CSP (`frameDomains`) decides whether it loads. */
  embedUrl: string;
  /** The article the figure belongs to; null for a playground (`url` is then its page). */
  articleTitle: string | null;
}

/** An equation evaluated for given numbers: what was put in, and what came out. */
export interface CalculationView extends ViewBase {
  type: "calculation";
  /** The equation's name. */
  name: string;
  /** The equation as its page states it. */
  formulaHtml: string;
  /** The result: "R = 40.7886 m", as maths, and the same as plain text to copy. */
  resultHtml: string;
  resultText: string;
  /** The rearrangement that was evaluated, when it is not the equation as stated. */
  usedHtml: string | null;
  /** The rearrangement with the numbers in it. */
  substitutionHtml: string;
  inputs: { html: string; meaning: RichRuns; value: string; standard: boolean }[];
  /** What the same values also give, by another relation of the equation. */
  alternatives: { label: string; value: string }[];
  /** When the equation holds. */
  validity: RichRuns | null;
  /** How the number was reached and rounded. */
  /** A warning that the values do not belong together, or null. */
  note: string | null;
  precision: string;
}

/** Things to ask for, each with what comes back. */
export interface ExamplesView extends ViewBase {
  type: "examples";
  title: string;
  lead: string;
  examples: { title: string; prompt: string; expect: string; url: string; followUp: string }[];
}

export type WidgetView = EquationView | GraphView | TimelineView | FigureView | CalculationView | ExamplesView;
