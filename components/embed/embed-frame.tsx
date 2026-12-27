"use client";

import { useEffect, useRef, type ReactNode } from "react";
import clsx from "clsx";
import { ArrowUpRight } from "@/components/ui/icons";
import { EMBED_MESSAGE_SOURCE, type EmbedMessage } from "@/lib/embed/paths";

/** True when the page is inside another page. Reading `window.top` itself can throw across origins. */
function isFramed(): boolean {
  try {
    return window.parent !== window;
  } catch {
    return true;
  }
}

function tell(message: EmbedMessage): void {
  try {
    // Any origin may read these: a height and a public address of this site.
    window.parent.postMessage(message, "*");
  } catch {
    // no parent to tell
  }
}

/**
 * Opens a link from inside the frame. Every other page of the site refuses to
 * be framed, so a link must never load in the frame itself. A new tab is tried
 * first; where the sandbox blocks it (Claude does), the widget is asked to
 * open the link instead.
 */
function openOutside(url: string): void {
  let opened: Window | null = null;
  try {
    opened = window.open(url, "_blank");
  } catch {
    opened = null;
  }
  if (opened) {
    try {
      opened.opener = null;
    } catch {
      // already cut off
    }
    return;
  }
  tell({ source: EMBED_MESSAGE_SOURCE, type: "open-link", url });
}

/**
 * The whole of a frame-only page: the figure or playground, then one line
 * with a link to the real page. It also keeps the frame on this page (links
 * open outside) and reports its height so the widget can size the frame.
 */
export function EmbedFrame({
  fill = false,
  label,
  openHref,
  openLabel,
  children,
}: {
  /** A playground fills the frame; a figure takes the height it needs. */
  fill?: boolean;
  /** Shown at the start of the bottom line. */
  label?: string;
  /** Absolute address of the page this figure or playground belongs to. */
  openHref: string;
  openLabel: string;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isFramed()) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      let url: URL;
      try {
        url = new URL(target.href, window.location.href);
      } catch {
        return;
      }
      if (url.protocol !== "https:" && url.protocol !== "http:") {
        event.preventDefault();
        return;
      }
      // A link within this page (an anchor) is left alone.
      if (url.origin === window.location.origin && url.pathname === window.location.pathname) return;
      event.preventDefault();
      event.stopPropagation();
      openOutside(url.href);
    };
    // On window, in the capture phase: before React and next/link see the click.
    window.addEventListener("click", onClick, true);
    // Only the immediate embedding parent may update this transient theme.
    // Its origin can be an opaque MCP sandbox, so authenticate by WindowProxy.
    const onTheme = (event: MessageEvent) => {
      if (event.source !== window.parent || event.data?.source !== "physics-host" || event.data?.type !== "theme") return;
      const theme = event.data.theme;
      if (theme !== "light" && theme !== "dark") return;
      document.documentElement.dataset.theme = theme;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#FAFBFD" : "#131315");
    };
    window.addEventListener("message", onTheme);

    const root = rootRef.current;
    let observer: ResizeObserver | null = null;
    if (root && typeof ResizeObserver !== "undefined") {
      let last = 0;
      observer = new ResizeObserver(() => {
        const height = Math.ceil(root.getBoundingClientRect().height);
        if (height === last) return;
        last = height;
        tell({ source: EMBED_MESSAGE_SOURCE, type: "size", height });
      });
      observer.observe(root);
    }

    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("message", onTheme);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-embed={fill ? "play" : "figure"}
      className={clsx(
        "w-full bg-[var(--color-bg-0)]",
        fill ? "flex h-dvh min-h-[420px] flex-col" : "p-1.5 sm:p-2",
      )}
    >
      {fill ? (
        // The way back to /play and the link to Ask (both `.nav-link` in the
        // playground's side card) lead to pages that cannot load in a frame.
        <div className="relative min-h-0 flex-1 [&_a.nav-link]:hidden">{children}</div>
      ) : (
        children
      )}
      <div
        className={clsx(
          "flex min-h-9 shrink-0 items-center justify-between gap-3 ps-2.5 pe-1",
          fill ? "border-t border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]" : "mt-1",
        )}
      >
        <span className="min-w-0 truncate ui-eyebrow text-xs text-[var(--color-fg-3)]">{label}</span>
        <a
          href={openHref}
          target="_blank"
          rel="noopener"
          className="nav-link inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-2.5 ui-label text-xs text-[var(--color-cyan-dim)] transition-colors duration-[var(--duration-fast)] hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] hover:text-[var(--color-fg-0)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
        >
          {openLabel}
          <ArrowUpRight size={12} aria-hidden="true" className="shrink-0 rtl:-scale-x-100" />
        </a>
      </div>
    </div>
  );
}
