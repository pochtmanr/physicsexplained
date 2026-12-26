import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAppResource, RESOURCE_MIME_TYPE } from "@modelcontextprotocol/ext-apps/server";
import { MCP_SERVER_URL, sandboxHash } from "@/lib/security/response-headers.mjs";
import { SITE } from "@/lib/seo/config";
import { WIDGET_ASSET_ORIGIN, WIDGET_HTML, WIDGET_URI } from "./generated";

/** The origin of the pages `show_figure` frames: this site, and nothing else. */
export const WIDGET_FRAME_ORIGIN = new URL(SITE.baseUrl).origin;

/**
 * The host Claude serves this view from. Naming it keeps the host the same in
 * every conversation, which the figure pages rely on: their `frame-ancestors`
 * lists this exact host (lib/security/response-headers.mjs), and without it
 * Claude picks a new one each time and the site refuses the frame.
 */
export const CLAUDE_SANDBOX_HOST = `${sandboxHash(MCP_SERVER_URL)}.claudemcpcontent.com`;

/**
 * `_meta.ui.domain` means a different thing to each assistant, and each
 * documents its own format (docs/connector.md, "Verified against the docs"):
 *
 * - Claude: the sandbox host itself, exactly `{hash}.claudemcpcontent.com`.
 *   Any other value fails its validation and it shows an error in place of
 *   the widget.
 * - ChatGPT: the app's own site as an origin, for "Open in app" and link
 *   handling; required of a submission with UI, and "not its generated
 *   sandbox origin". `openai/widgetDomain` is its alias for the same key.
 *
 * So the value is chosen by who asks.
 */
export type WidgetHost = "claude" | "chatgpt";

/**
 * Which assistant is reading the widget. The server keeps no session, so a
 * `resources/read` arrives without the `clientInfo` of `initialize`; the HTTP
 * headers are all there is. ChatGPT's MCP client names itself in `User-Agent`
 * ("openai-mcp/1.0.0"). Neither assistant documents its header, so this is
 * only ever a positive match for ChatGPT, and everything else gets Claude's
 * value: the one whose wrong value breaks the widget outright, and what every
 * caller was sent before the two were told apart.
 */
export function widgetHostFor(userAgent: string | null | undefined): WidgetHost {
  return /\b(openai-mcp|chatgpt)\b/i.test(userAgent ?? "") ? "chatgpt" : "claude";
}

/**
 * The widget the `show_`/`plot_` tools open (MCP Apps: a `ui://` resource the
 * host loads in a sandboxed frame). It fetches nothing; the only outside
 * origin is this site: KaTeX's fonts (`resourceDomains`) and, for
 * `show_figure`, the chrome-free figure pages it frames (`frameDomains`).
 *
 * `frameDomains` is the standard MCP Apps key and both hosts read it there:
 * one exact origin, no path, no trailing slash, no wildcard. A host that has
 * not allowed the origin (Claude outside a Verified listing, ChatGPT before
 * approval) leaves the frame empty, and the widget then shows its link card.
 *
 * This is its `_meta` for one assistant.
 */
export function widgetResourceMeta(host: WidgetHost) {
  return {
    ui: {
      csp: { resourceDomains: [WIDGET_ASSET_ORIGIN], frameDomains: [WIDGET_FRAME_ORIGIN] },
      prefersBorder: false,
      domain: host === "chatgpt" ? WIDGET_FRAME_ORIGIN : CLAUDE_SANDBOX_HOST,
    },
    // ChatGPT's alias for `ui.domain`, always the site. Claude does not read
    // it; a ChatGPT request that was not recognised still finds the site here.
    "openai/widgetDomain": WIDGET_FRAME_ORIGIN,
  };
}

const headerOf = (headers: Record<string, string | string[] | undefined> | undefined, name: string) => {
  const value = headers?.[name];
  return Array.isArray(value) ? value[0] : value;
};

export function registerWidget(server: McpServer): void {
  registerAppResource(
    server,
    `${SITE.name} view`,
    WIDGET_URI,
    {
      mimeType: RESOURCE_MIME_TYPE,
      description: "Draws an equation card, a graph, a timeline or a live figure from a tool result.",
    },
    async (_uri, extra) => {
      const userAgent = headerOf(extra.requestInfo?.headers, "user-agent");
      const host = widgetHostFor(userAgent);
      // Hosts read the widget rarely (they cache it by address). The line is
      // how to see which client each assistant really sends: docs/connector.md.
      console.info(`[mcp] widget read as ${host}; user-agent: ${(userAgent ?? "none").slice(0, 120)}`);
      return {
        contents: [
          { uri: WIDGET_URI, mimeType: RESOURCE_MIME_TYPE, text: WIDGET_HTML, _meta: widgetResourceMeta(host) },
        ],
      };
    },
  );
}
