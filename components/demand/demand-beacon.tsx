"use client";

import { useEffect } from "react";

const sent = new Set<string>();

/**
 * Tells /api/demand that this page was a 404, or was shown in English in
 * place of a translation. One request per page view, fire and forget; the
 * server keeps one hit per visitor, page and day. Renders nothing.
 */
export function DemandBeacon({ kind, locale }: { kind: "404" | "locale_fallback"; locale?: string }) {
  useEffect(() => {
    const path = window.location.pathname;
    const key = `${kind}|${path}`;
    if (sent.has(key)) return;
    sent.add(key);
    fetch("/api/demand", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind, path, locale, referrer: document.referrer || undefined }),
      keepalive: true,
    }).catch(() => {});
  }, [kind, locale]);
  return null;
}
