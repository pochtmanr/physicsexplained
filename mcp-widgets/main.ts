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
import { widgetLabels } from "@/lib/mcp/widgets/labels";
import { renderCalculation } from "./calculation";
import { el } from "./dom";
import { renderExamples } from "./examples";
import { renderFallback } from "./fallback";
import { renderEquation } from "./equation";
import { renderFigure, type FigureHost } from "./figure";
import { renderGraph } from "./graph";
import { renderTimeline } from "./timeline";
import { applyHostLayout } from "./host-layout";

const root = document.getElementById("root") as HTMLElement;
const app = new App({ name: "physics-explained-view", version: "1.0.0" });
let lifetime = new AbortController();

function clearView(): void {
  lifetime.abort();
  lifetime = new AbortController();
}

/**
 * Open an address through the host. When the host refuses, or has no such
 * ability, the address itself is shown next to the link, to copy by hand.
 */
function openThroughHost(url: string, beside?: HTMLElement): void {
  const failed = () => {
    if (root.querySelector(".link-failed")) return;
    const field = el("input", "copy-field");
    field.readOnly = true;
    field.value = url;
    field.dir = "ltr";
    const words = widgetLabels(document.documentElement.dir === "rtl" ? "he" : "en").openFailed;
    field.setAttribute("aria-label", words);
    const note = el("p", "notice link-failed", words, field);
    note.setAttribute("role", "status");
    const foot = beside?.closest(".foot, .example, .card") ?? root.querySelector(".card");
    (foot ?? root).append(note);
    field.select();
  };
  app.openLink({ url }).then((result) => result?.isError && failed(), failed);
}

/** What a live figure needs from the host: its theme, what it may frame, and full screen if offered. */
function figureHost(): FigureHost {
  const context = app.getHostContext();
  const canExpand = context?.availableDisplayModes?.includes("fullscreen") ?? false;
  return {
    theme: context?.theme,
    frameDomains: app.getHostCapabilities()?.sandbox?.csp?.frameDomains,
    openLink: (url) => openThroughHost(url),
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
  applyHostLayout(root, context);
  if (context.theme) {
    root.querySelectorAll<HTMLIFrameElement>("iframe[data-physics-frame]").forEach((frame) => {
      frame.contentWindow?.postMessage({ source: "physics-host", type: "theme", theme: context.theme }, new URL(frame.src).origin);
    });
  }
}

function render(view: WidgetView): void {
  clearView();
  document.documentElement.dir = view.dir;
  document.documentElement.lang = view.dir === "rtl" ? "he" : "en";
  const { signal } = lifetime;
  const card = ((): HTMLElement => {
    switch (view.type) {
      case "equation":
        return renderEquation(view, signal);
      case "calculation":
        return renderCalculation(view, signal);
      case "graph":
        return renderGraph(view, signal);
      case "figure":
        return renderFigure(view, figureHost(), signal);
      case "timeline":
        return renderTimeline(view);
      case "examples":
        return renderExamples(view, signal);
    }
  })();
  root.replaceChildren(card);
}

app.ontoolresult = (result) => {
  const view = (result._meta as Record<string, unknown> | undefined)?.[VIEW_META_KEY] as WidgetView | undefined;
  if (view && typeof view === "object" && "type" in view) {
    try {
      render(view);
      return;
    } catch (error) {
      console.error("[physics-view] render failed", error);
    }
  }
  // An error, or a host that drops `_meta`: show the text the tool returned.
  const text = (result.content ?? [])
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("\n")
    .trim();
  clearView();
  root.replaceChildren(renderFallback(text));
};

app.onhostcontextchanged = applyContext;
app.onteardown = async () => {
  clearView();
  root.replaceChildren();
  return {};
};

// Links leave through the host, which asks the reader first.
root.addEventListener("click", (event) => {
  const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!anchor) return;
  event.preventDefault();
  openThroughHost(anchor.href, anchor);
});

void app.connect().then(() => applyContext(app.getHostContext())).catch(() => {
  // Keep the tool's text if it already arrived before the connection failed.
  if (!root.hasChildNodes()) root.textContent = "Physics.explained · https://physics.it.com";
});
