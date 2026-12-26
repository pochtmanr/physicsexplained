// Security headers for every response, built here so next.config.mjs and the
// tests share one definition. Plain .mjs: next.config.mjs cannot import
// TypeScript. Types are in response-headers.d.mts.

import { createHash } from "node:crypto";

/**
 * The address of the connector. Claude and ChatGPT each serve the connector's
 * widget from a sandbox host derived from a hash of this exact string, so it
 * must match what the listings point at (docs/connector.md).
 */
export const MCP_SERVER_URL = "https://physics.it.com/api/mcp";

/** First 32 hex characters of the SHA-256 of the server URL, as both hosts define it. */
export function sandboxHash(serverUrl) {
  return createHash("sha256").update(serverUrl).digest("hex").slice(0, 32);
}

const HTTPS_ORIGIN = /^https:\/\/(\*\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(:\d+)?$/;

/** Extra origins from EMBED_EXTRA_FRAME_ANCESTORS (space separated), for a staging or tunnel server. */
export function parseExtraAncestors(value) {
  return (value ?? "")
    .split(/\s+/)
    .filter((origin) => HTTPS_ORIGIN.test(origin));
}

/**
 * Who may frame the pages under /embed. A browser tests `frame-ancestors`
 * against every frame above the page, so the list needs the widget's sandbox
 * origin and the assistant's own page, for each assistant.
 *
 * The sandbox origins are exact hosts, not `*.claudemcpcontent.com` or
 * `*.web-sandbox.oaiusercontent.com`: a wildcard would let every other
 * connector's widget frame these pages.
 */
export function embedFrameAncestors(extra = []) {
  const hash = sandboxHash(MCP_SERVER_URL);
  const { host } = new URL(MCP_SERVER_URL);
  return [
    // Claude: the connector's sandbox host, then the page it sits in.
    `https://${hash}.claudemcpcontent.com`,
    "https://claude.ai",
    // ChatGPT: the origin generated from the server URL, the older one named
    // after the widget domain (kept while OpenAI moves apps over), the page.
    `https://mcp-endpoint-${hash}.web-sandbox.oaiusercontent.com`,
    `https://${host.replaceAll(".", "-")}.web-sandbox.oaiusercontent.com`,
    "https://chatgpt.com",
    ...extra,
  ];
}

/**
 * Source patterns of the frame-only pages, and of nothing else: one figure or
 * one playground. English has no prefix, other locales do.
 */
export const EMBED_SOURCES = [
  "/embed/:kind(figure|play)/:id",
  "/:locale(en|he)/embed/:kind(figure|play)/:id",
];

/** Every other path. Keep in step with EMBED_SOURCES; a test checks the two never overlap. */
export const NON_EMBED_SOURCE = "/:path((?!(?:(?:en|he)/)?embed/(?:figure|play)/[^/]+$).*)";

// Content-Security-Policy. Shipped Report-Only first so we can observe
// violations on KaTeX / jsxgraph / Turnstile / Supabase / Google Analytics
// before promoting to an enforcing `Content-Security-Policy` header.
function reportOnlyCsp(frameAncestors) {
  return [
    "default-src 'self'",
    // Next.js inlines a small runtime script; unsafe-eval is needed in dev.
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://www.googletagmanager.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://challenges.cloudflare.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
    "frame-src https://challenges.cloudflare.com",
    `frame-ancestors ${frameAncestors}`,
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
}

const commonHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

/**
 * The rules for `headers()` in next.config.mjs.
 *
 * Next cannot remove a header in a later rule, only replace its value, and a
 * frame-only page must send no `X-Frame-Options` at all. So the framing
 * headers are not in the catch-all rule: one rule gives them to every path
 * that is not under /embed, and the /embed rules send an allow-list instead.
 */
export function siteHeaderRules(env = process.env) {
  const ancestors = embedFrameAncestors(parseExtraAncestors(env.EMBED_EXTRA_FRAME_ANCESTORS)).join(" ");
  const embedHeaders = [
    // Enforced, unlike the site's main policy: this is what admits the two assistants and nobody else.
    { key: "Content-Security-Policy", value: `frame-ancestors ${ancestors}` },
    { key: "Content-Security-Policy-Report-Only", value: reportOnlyCsp(ancestors) },
  ];
  return [
    { source: "/:path*", headers: commonHeaders },
    {
      source: NON_EMBED_SOURCE,
      headers: [
        { key: "Content-Security-Policy-Report-Only", value: reportOnlyCsp("'none'") },
        { key: "X-Frame-Options", value: "DENY" },
      ],
    },
    ...EMBED_SOURCES.map((source) => ({ source, headers: embedHeaders })),
  ];
}
