// @vitest-environment node
// (esbuild does not run under jsdom.)
import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { buildWidgetModule, GENERATED_PATH } from "@/scripts/mcp/build-widgets";

describe("the built widget", () => {
  it("is up to date with mcp-widgets/ (run `pnpm mcp:build-widgets`)", async () => {
    // Compared as a boolean: a failed string match would print the whole bundle.
    const fresh = (await readFile(GENERATED_PATH, "utf8")) === (await buildWidgetModule());
    expect(fresh, "lib/mcp/widgets/generated.ts is stale").toBe(true);
  }, 60_000);

  it("is one document that loads nothing but KaTeX fonts from the site", async () => {
    const { WIDGET_HTML, WIDGET_URI, WIDGET_ASSET_ORIGIN } = await import("@/lib/mcp/widgets/generated");
    expect(WIDGET_URI).toMatch(/^ui:\/\/physics-explained\/view-[0-9a-f]{10}\.html$/);
    expect(WIDGET_HTML).not.toMatch(/<script[^>]+src=/i);
    expect(WIDGET_HTML).not.toMatch(/<link[^>]+href=/i);
    const urls = [...WIDGET_HTML.matchAll(/url\((https?:[^)]+)\)/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.every((u) => u.startsWith(`${WIDGET_ASSET_ORIGIN}/mcp-assets/katex/fonts/`))).toBe(true);
    // A live figure's frame gets its address from the tool result at run
    // time: the document itself names no page to frame.
    expect(WIDGET_HTML).not.toMatch(/<iframe/i);
    expect(WIDGET_HTML).not.toMatch(/\/embed\/(figure|play)/);
  });
});
