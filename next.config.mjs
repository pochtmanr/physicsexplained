import createMDX from "@next/mdx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import createNextIntlPlugin from "next-intl/plugin";
import { siteHeaderRules } from "./lib/security/response-headers.mjs";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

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
    return [
      // Security headers, and the framing allow-list of the pages under /embed.
      ...siteHeaderRules(),
      // KaTeX fonts for the MCP widget, which loads them from a sandboxed
      // frame on the assistant's own origin (see lib/mcp/widgets/register.ts).
      {
        source: "/mcp-assets/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      // The blog's RSS feed, in English and in a translation.
      { source: "/blog/feed.xml", destination: "/feeds/blog/en" },
      { source: "/:locale([a-z]{2})/blog/feed.xml", destination: "/feeds/blog/:locale" },
      // Markdown mirrors for AI crawlers: /{page-path}.md → app/md/[...path].
      // Covers /{branch}/{topic}.md, /dictionary/{slug}.md, /physicists/{slug}.md.
      {
        source: "/:head/:tail\\.md",
        destination: "/md/:head/:tail",
      },
      // Lists and guides: /{branch}.md, /equations.md, /dictionary.md,
      // /physicists.md, /play.md, /connect.md. Any other name is a 404 there.
      {
        source: "/:page([a-z-]+)\\.md",
        destination: "/md/:page",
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
      // Links to a simulation shared before it moved to /play/<slug>/run carry
      // its state in `s`. The query goes along. Not permanent: /play/<slug>
      // itself is a page of its own.
      ...["/play/:slug", "/:locale(en|he)/play/:slug"].map((source) => ({
        source,
        has: [{ type: "query", key: "s" }],
        destination: `${source.replace("(en|he)", "")}/run`,
        permanent: false,
      })),
      // A common misspelling of the index for AI assistants.
      { source: "/llm.txt", destination: "/llms.txt", permanent: true },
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
