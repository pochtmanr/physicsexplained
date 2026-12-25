import createMDX from "@next/mdx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Content-Security-Policy. Shipped Report-Only first so we can observe
// violations on KaTeX / jsxgraph / Turnstile / Supabase / Google Analytics
// before promoting to an enforcing `Content-Security-Policy` header.
const csp = [
  "default-src 'self'",
  // Next.js inlines a small runtime script; unsafe-eval is needed in dev.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://challenges.cloudflare.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy-Report-Only", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Always render <title>, description, canonical and Open Graph tags inside
  // <head>. By default Next streams metadata into <body> for every user agent
  // it does not recognise as a bot, which hides it from AI fetchers and
  // link-preview scrapers that are not on its built-in list.
  htmlLimitedBots: /.*/,
  pageExtensions: ["ts", "tsx", "mdx"],
  // Each page loads the styles of what it imports, in the files webpack makes
  // for it. Next's default merges CSS modules across routes: measured on the
  // build of 25 Dec 2026, the home page then loaded 8 render-blocking
  // stylesheets (236 KB) with playground, article and dictionary styles it
  // never uses; without merging it loads 4 (188 KB).
  experimental: { cssChunking: false },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return [
      // Markdown mirrors for AI crawlers: /{page-path}.md → app/md/[...path].
      // Covers /{branch}/{topic}.md, /dictionary/{slug}.md, /physicists/{slug}.md.
      {
        source: "/:head/:tail\\.md",
        destination: "/md/:head/:tail",
      },
      // The two lists: /equations.md and /dictionary.md.
      {
        source: "/:list(equations|dictionary)\\.md",
        destination: "/md/:list",
      },
      // The same in a translation: /{locale}/{page-path}.md.
      {
        source: "/:locale([a-z]{2})/:head/:tail\\.md",
        destination: "/md/:locale/:head/:tail",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/harmonic-motion",
        destination: "/classical-mechanics/the-simple-pendulum",
        permanent: true,
      },
      {
        source: "/kepler",
        destination: "/classical-mechanics/kepler",
        permanent: true,
      },
      {
        source: "/:locale/classical-mechanics/pendulum",
        destination: "/:locale/classical-mechanics/the-simple-pendulum",
        permanent: true,
      },
      {
        source: "/classical-mechanics/pendulum",
        destination: "/classical-mechanics/the-simple-pendulum",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [[rehypeKatex, { strict: false }]],
  },
});

export default withNextIntl(withMDX(nextConfig));
