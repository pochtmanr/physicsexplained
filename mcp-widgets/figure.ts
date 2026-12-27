import type { FigureView } from "@/lib/mcp/widgets/views";
import { EMBED_MESSAGE_SOURCE, type EmbedMessage } from "@/lib/embed/paths";
import { el, link } from "./dom";

/** What the card needs to know about the host it sits in. */
export interface FigureHost {
  theme: "light" | "dark" | undefined;
  /**
   * The origins the host says it lets this view frame, when it says: an
   * array without the site means the frame would stay empty.
   */
  frameDomains: readonly string[] | undefined;
  /** Null when the host offers no full-screen mode. */
  toggleFullscreen: (() => void) | null;
  /** Opens an address through the host, which asks the reader first. */
  openLink: (url: string) => void;
}

/**
 * What the framed page may do. It is this site's own page, on its own origin:
 *   allow-scripts        the figures are canvases driven by script;
 *   allow-same-origin    the page keeps the site's origin, without which its
 *                        scripts, fonts and stored theme fail to load (it is a
 *                        different origin from this view, so it cannot reach out);
 *   allow-popups (+ -to-escape-sandbox)
 *                        its "open on the site" links open an ordinary tab
 *                        where the host lets them.
 * Left out: forms, modals, downloads, pointer lock, top navigation.
 */
const SANDBOX = "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox";

/** How long a frame in view may take to load before the card gives up on it. */
const LOAD_TIMEOUT_MS = 15_000;
/**
 * How long a loaded frame may stay silent. The figure page reports its height
 * as soon as it runs; a frame the site itself refused (its `frame-ancestors`
 * does not list this host) also fires `load`, on the browser's error page,
 * and never speaks.
 */
const HELLO_TIMEOUT_MS = 10_000;
const MIN_HEIGHT = 200;
const MAX_HEIGHT = 1400;

/** A message from the figure page, or null for anything else that reaches the window. */
function embedMessage(data: unknown): EmbedMessage | null {
  if (typeof data !== "object" || data === null) return null;
  const message = data as Partial<EmbedMessage>;
  if (message.source !== EMBED_MESSAGE_SOURCE) return null;
  if (message.type === "size" && typeof message.height === "number" && Number.isFinite(message.height)) {
    return { source: EMBED_MESSAGE_SOURCE, type: "size", height: message.height };
  }
  if (message.type === "open-link" && typeof message.url === "string") {
    return { source: EMBED_MESSAGE_SOURCE, type: "open-link", url: message.url };
  }
  return null;
}

function frameAddress(view: FigureView, theme: FigureHost["theme"]): URL | null {
  try {
    const url = new URL(view.embedUrl);
    if (url.protocol !== "https:" && url.hostname !== "localhost") return null;
    if (theme) url.searchParams.set("theme", theme);
    return url;
  } catch {
    return null;
  }
}

/**
 * A live figure: the site's chrome-free page in a frame, with the caption
 * and links around it. The host decides whether the frame may load (see
 * `frameDomains` in lib/mcp/widgets/register.ts). When it may not, or the
 * page does not arrive, the frame is taken out and the card is the caption
 * with its links: complete, with no empty box.
 */
export function renderFigure(view: FigureView, host: FigureHost, signal?: AbortSignal): HTMLElement {
  const isPlay = view.kind === "playground";
  const card = el("article", "card figure");
  const badge = isPlay ? view.labels.playground : view.labels.figure;
  card.append(el("header", "head", el("h1", "title", view.title), el("span", "badge", badge)));
  if (view.caption && view.caption !== view.title) card.append(el("p", "lead", view.caption));

  const foot = el(
    "footer",
    "foot",
    link(isPlay ? view.labels.openPlayground : view.labels.openFigure, view.embedUrl, "link button"),
    isPlay
      ? null
      : link(view.articleTitle ? `${view.labels.article}: ${view.articleTitle}` : view.labels.article, view.url, "link open"),
  );

  const address = frameAddress(view, host.theme);
  const allowed = !host.frameDomains || (address !== null && host.frameDomains.includes(address.origin));
  if (!address || !allowed) {
    card.append(el("p", "notice", view.labels.frameBlocked), foot);
    return card;
  }

  const stage = el("div", isPlay ? "stage play" : "stage");
  const frame = el("iframe", "embed-frame");
  frame.dataset.physicsFrame = "";
  frame.title = view.title;
  frame.loading = "lazy";
  frame.referrerPolicy = "no-referrer";
  frame.setAttribute("sandbox", SANDBOX);
  // No camera, microphone, location or other device feature is passed on.
  frame.setAttribute("allow", "");

  let settled = false;
  let seen: IntersectionObserver | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stopWatching = () => {
    settled = true;
    if (timer) clearTimeout(timer);
    document.removeEventListener("securitypolicyviolation", onViolation);
  };
  const giveUp = () => {
    if (settled) return;
    stopWatching();
    seen?.disconnect();
    window.removeEventListener("message", onMessage);
    frame.remove();
    foot.querySelector(".expand")?.remove();
    stage.replaceWith(el("p", "notice", view.labels.frameBlocked));
    card.classList.add("blocked");
  };
  // Only this frame, and only from the site's own origin, is listened to.
  function onMessage(event: MessageEvent): void {
    if (event.source !== frame.contentWindow || event.origin !== address!.origin) return;
    const message = embedMessage(event.data);
    if (!message) return;
    // The page is running: nothing left to wait for.
    if (!settled) {
      stopWatching();
      stage.classList.add("loaded");
      stage.querySelector(".loading")?.remove();
    }
    if (message.type === "size") {
      // A playground fills whatever it is given; a figure says how tall it is.
      if (isPlay) return;
      const height = Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, Math.ceil(message.height)));
      stage.style.setProperty("--embed-height", `${height}px`);
      stage.classList.add("sized");
      return;
    }
    try {
      if (new URL(message.url).origin === address!.origin) host.openLink(message.url);
    } catch {
      // not an address
    }
  }
  window.addEventListener("message", onMessage);
  // A host that has not allowed the site blocks the frame through this
  // view's own policy, and the browser reports it here.
  function onViolation(event: SecurityPolicyViolationEvent): void {
    const directive = event.effectiveDirective || event.violatedDirective;
    if (/^(frame-src|child-src|default-src)/.test(directive) && event.blockedURI.startsWith(address!.origin)) giveUp();
  }
  document.addEventListener("securitypolicyviolation", onViolation);
  frame.addEventListener("load", () => {
    frame.contentWindow?.postMessage({ source: "physics-host", type: "theme", theme: document.documentElement.dataset.theme ?? host.theme }, address.origin);
    if (settled) return;
    // Something arrived, but it may be an error page: it stays hidden until the page speaks.
    if (timer) clearTimeout(timer);
    timer = setTimeout(giveUp, HELLO_TIMEOUT_MS);
  });
  frame.addEventListener("error", giveUp);
  // The frame loads lazily, so the clock starts when it comes into view.
  const startClock = () => {
    if (!settled && !timer) timer = setTimeout(giveUp, LOAD_TIMEOUT_MS);
  };
  if (typeof IntersectionObserver === "function") {
    seen = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      seen?.disconnect();
      startClock();
    });
    seen.observe(stage);
  } else {
    startClock();
  }

  frame.src = address.href;
  const loading = el("p", "loading", view.labels.loadingFigure);
  loading.setAttribute("role", "status");
  stage.append(loading, frame);
  card.append(stage);

  if (host.toggleFullscreen) {
    const toggle = el(
      "button",
      "ghost expand",
      el("span", "when-inline", view.labels.fullscreen),
      el("span", "when-full", view.labels.exitFullscreen),
    );
    toggle.type = "button";
    toggle.addEventListener("click", host.toggleFullscreen);
    foot.append(toggle);
  }
  card.append(foot);
  signal?.addEventListener("abort", () => {
    stopWatching();
    seen?.disconnect();
    window.removeEventListener("message", onMessage);
    frame.remove();
  }, { once: true });
  return card;
}
