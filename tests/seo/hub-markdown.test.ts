import { describe, expect, it } from "vitest";
// @ts-expect-error The matcher Next itself uses; it ships without types.
import { match } from "next/dist/compiled/path-to-regexp";
// @ts-expect-error A plain JavaScript file, with no types of its own.
import config from "@/next.config.mjs";
import { BRANCHES } from "@/lib/content/branches";
import { PLAYGROUND_LIST } from "@/lib/content/playgrounds";
import { SITE } from "@/lib/seo/config";
import { connectMarkdown, hubMarkdown } from "@/lib/seo/hub-markdown";
import { buildLlmsTxt } from "@/lib/seo/llms";

interface Rule {
  source: string;
  destination: string;
}

/** Where next.config.mjs sends a path, or null. */
async function rewritten(path: string): Promise<string | null> {
  const rules = await (config as { rewrites: () => Promise<Rule[]> }).rewrites();
  for (const { source, destination } of rules) {
    const hit = match(source)(path);
    if (hit) return destination.replace(/:([a-z]+)/g, (_, key) => (hit.params as Record<string, string>)[key]);
  }
  return null;
}

describe("Markdown of list and guide pages", () => {
  it("has a file for each live branch, with its live topics and no others", () => {
    for (const b of BRANCHES) {
      const md = hubMarkdown([b.slug]);
      if (b.status !== "live") {
        expect(md).toBeNull();
        continue;
      }
      for (const t of b.topics) {
        const link = `(${SITE.baseUrl}/${b.slug}/${t.slug}.md)`;
        if (t.status === "live") expect(md, t.slug).toContain(link);
        else expect(md, t.slug).not.toContain(link);
      }
    }
  });

  it("has a file for each playground, with its text and the way into it", () => {
    for (const { slug } of PLAYGROUND_LIST) {
      const md = hubMarkdown(["play", slug])!;
      expect(md).toContain(`${SITE.baseUrl}/play/${slug}/run`);
      expect(md).not.toMatch(/undefined|\[object/);
      expect(md.startsWith(`# ${slug}\n`)).toBe(false);
      expect(hubMarkdown(["play"])).toContain(`(${SITE.baseUrl}/play/${slug}.md)`);
    }
  });

  it("explains the connector, with its address filled in", () => {
    const md = connectMarkdown();
    expect(md).toContain(`\`${SITE.baseUrl}/api/mcp\``);
    expect(md).toContain("`solve_equation`");
    expect(md).not.toMatch(/undefined|\[object|\{url\}/);
  });

  it("returns null for anything else", () => {
    for (const path of [["nope"], ["play", "nope"], ["dictionary"], ["equations"], ["physicists"], ["relativity", "time-dilation"], ["he", "play", "wormhole"]]) {
      expect(hubMarkdown(path)).toBeNull();
    }
  });
});

describe("addresses in next.config.mjs", () => {
  it("routes every .md link of llms.txt to the Markdown route", async () => {
    const paths = [...buildLlmsTxt().matchAll(/\]\((\S+\.md)\)/g)].map((m) => m[1].slice(SITE.baseUrl.length));
    expect(paths.length).toBeGreaterThan(100);
    for (const path of paths) {
      expect(await rewritten(path), path).toBe(`/md${path.replace(/\.md$/, "")}`);
    }
  });

  it("sends the misspelled /llm.txt to /llms.txt", async () => {
    const rules = await (config as { redirects: () => Promise<Rule[]> }).redirects();
    expect(rules.find((r) => r.source === "/llm.txt")?.destination).toBe("/llms.txt");
  });
});
