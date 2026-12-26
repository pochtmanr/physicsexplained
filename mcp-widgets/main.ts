// The one view the MCP server's widget tools share. The host (Claude,
// ChatGPT, any MCP Apps client) loads it in a sandboxed frame and hands it
// the tool result; what to draw is in the result's `_meta` (see
// lib/mcp/widgets/views.ts). Built into lib/mcp/widgets/generated.ts by
// `pnpm mcp:build-widgets`.

import {
  App,
  applyDocumentTheme,
  applyHostFonts,
  applyHostStyleVariables,
  type McpUiHostContext,
} from "@modelcontextprotocol/ext-apps";
import { VIEW_META_KEY, type WidgetView } from "@/lib/mcp/widgets/views";
import { renderEquation } from "./equation";
import { renderFigure, type FigureHost } from "./figure";
import { renderGraph } from "./graph";
import { renderTimeline } from "./timeline";

const root = document.getElementById("root") as HTMLElement;
const app = new App({ name: "physics-explained-view", version: "1.0.0" });

/** What a live figure needs from the host: its theme, what it may frame, and full screen if offered. */
function figureHost(): FigureHost {
  const context = app.getHostContext();
  const canExpand = context?.availableDisplayModes?.includes("fullscreen") ?? false;
  return {
    theme: context?.theme,
    frameDomains: app.getHostCapabilities()?.sandbox?.csp?.frameDomains,
    openLink: (url) => void app.openLink({ url }).catch(() => {}),
    toggleFullscreen: canExpand
      ? () => {
          const mode = document.documentElement.dataset.display === "fullscreen" ? "inline" : "fullscreen";
          void app
            .requestDisplayMode({ mode })
            .then((result) => {
              document.documentElement.dataset.display = result.mode;
            })
            .catch(() => {});
        }
      : null,
  };
}

function applyContext(context: Partial<McpUiHostContext> | undefined): void {
  if (!context) return;
  if (context.theme) applyDocumentTheme(context.theme);
  if (context.displayMode) document.documentElement.dataset.display = context.displayMode;
  if (context.styles?.variables) applyHostStyleVariables(context.styles.variables);
  if (context.styles?.css?.fonts) applyHostFonts(context.styles.css.fonts);
}

function render(view: WidgetView): void {
  document.documentElement.dir = view.dir;
  const card =
    view.type === "equation"
      ? renderEquation(view)
      : view.type === "graph"
        ? renderGraph(view)
        : view.type === "figure"
          ? renderFigure(view, figureHost())
          : renderTimeline(view);
  root.replaceChildren(card);
}

app.ontoolresult = (result) => {
  const view = (result._meta as Record<string, unknown> | undefined)?.[VIEW_META_KEY] as WidgetView | undefined;
  if (view && typeof view === "object" && "type" in view) {
    render(view);
    return;
  }
  // An error, or a host that drops `_meta`: show the text the tool returned.
  const text = (result.content ?? [])
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("\n")
    .trim();
  const fallback = document.createElement("pre");
  fallback.className = "fallback";
  fallback.textContent = text;
  root.replaceChildren(fallback);
};

app.onhostcontextchanged = applyContext;

// Links leave through the host, which asks the reader first.
root.addEventListener("click", (event) => {
  const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!anchor) return;
  event.preventDefault();
  void app.openLink({ url: anchor.href }).catch(() => {});
});

void app.connect().then(() => applyContext(app.getHostContext()));
