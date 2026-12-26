import { locales } from "@/i18n/config";

/**
 * The frame-only pages: one figure or one playground with no site chrome,
 * shown inside the connector's widget in Claude and ChatGPT (docs/security.md,
 * "Embeds"). Their framing headers are in lib/security/response-headers.mjs.
 */
export const EMBED_SEGMENT = "embed";

/** True for `/embed/...` and `/<locale>/embed/...`. */
export function isEmbedPath(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean);
  const first = (locales as readonly string[]).includes(segments[0] ?? "") ? segments[1] : segments[0];
  return first === EMBED_SEGMENT;
}

/** What an embedded page tells the widget around it, by `postMessage`. */
export const EMBED_MESSAGE_SOURCE = "physics-embed";

export type EmbedMessage =
  /** The height of the content in CSS pixels, sent whenever it changes. */
  | { source: typeof EMBED_MESSAGE_SOURCE; type: "size"; height: number }
  /** A link the frame could not open itself (the sandbox blocks new tabs). */
  | { source: typeof EMBED_MESSAGE_SOURCE; type: "open-link"; url: string };

/**
 * Sets the theme from `?theme=light|dark` before the page paints. Not stored:
 * the choice belongs to the chat around the frame, not to the visitor's site
 * preference. The two colours mirror lib/theme.ts.
 */
export const EMBED_THEME_SCRIPT = `(function(){try{var t=new URLSearchParams(location.search).get('theme');if(t!=='light'&&t!=='dark')return;document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',t==='light'?'#FAFBFD':'#131315');}}catch(e){}})();`;
