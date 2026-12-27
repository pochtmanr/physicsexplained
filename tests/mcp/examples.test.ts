import { beforeAll, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { parseMdx } from "@/scripts/content/parse-mdx";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/rate-limit", () => ({ enforceIpRateLimit: async () => ({ ok: true, count: 1, retryAfterSeconds: 60 }), getClientIp: () => "203.0.113.7" }));
vi.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
// The database's copy of an article is made from this file.
vi.mock("@/lib/content/fetch", () => ({
  getContentEntry: async (kind: string, slug: string, locale: string) => {
    const base = { kind, slug, locale, subtitle: null, blocks: [], meta: {}, localeFallback: false, title: slug };
    if (kind === "physicist") return { ...base, title: "Emmy Noether", meta: { contributions: ["proved Noether's theorem linking symmetries to conservation laws (1918)"] } };
    if (kind !== "topic") return { ...base, title: "ENTROPY" };
    const mdx = parseMdx(readFileSync(path.join(process.cwd(), "app/[locale]/(topics)", slug, "content.en.mdx"), "utf8"));
    return { ...base, title: mdx.title, blocks: mdx.blocks };
  },
}));
vi.mock("@/lib/problems/equation-strings", () => {
  const read = (slug: string, locale: string) => JSON.parse(readFileSync(path.join(process.cwd(), "messages", locale, "equations", `${slug}.json`), "utf8"));
  return {
    getEquationStringsOrEnglish: async (slug: string, locale: string) => {
      try {
        return { strings: read(slug, locale), inEnglish: false };
      } catch {
        return { strings: read(slug, "en"), inEnglish: true };
      }
    },
    getEquationDetails: async (slug: string, locale: string) => read(slug, locale),
  };
});

import { POST } from "@/app/api/mcp/route";
import { AUDIENCES, EXAMPLES, exampleCards } from "@/lib/mcp/examples";
import { VIEW_META_KEY } from "@/lib/mcp/widgets/views";

let id = 1;
async function call(name: string, args: object) {
  const res = await POST(new Request("http://localhost/api/mcp", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: id++, method: "tools/call", params: { name, arguments: args } }) }));
  return (await res.json()).result;
}

describe("the examples", () => {
  it.each(EXAMPLES.map((e) => [e.id, e] as const))("%s: the tool answers as promised, in both languages", async (_id, example) => {
    for (const locale of ["en", "he"] as const) {
      const args = example.tool === "get_constant" ? example.args : { ...example.args, locale };
      const result = await call(example.tool, args);
      expect(result.isError, result.content[0].text).toBeFalsy();
      if (locale === "en") expect(result.content[0].text).toContain(example.check);
      const bad = /.{40}(FIG\.|EQ\.\d|§|money shot|\[\]\().{20}/.exec(result.content[0].text);
      expect(bad?.[0]).toBeUndefined();
    }
  });

  it("have something for every reader, in both languages", () => {
    for (const audience of AUDIENCES) for (const locale of ["en", "he"] as const) expect(exampleCards(locale, audience).length).toBeGreaterThanOrEqual(3);
    for (const card of exampleCards("he")) expect(card.prompt).toMatch(/[\u0590-\u05ff]/);
  });

  it("are listed by show_examples, with a view", async () => {
    const all = await call("show_examples", {});
    expect(all.structuredContent.examples).toHaveLength(EXAMPLES.length);
    expect(all._meta[VIEW_META_KEY].type).toBe("examples");
    const he = await call("show_examples", { locale: "he", audience: "professionals" });
    expect(he._meta[VIEW_META_KEY].dir).toBe("rtl");
    expect(he.structuredContent.examples.every((e: { audience: string }) => e.audience === "professionals")).toBe(true);
  });
});

describe("a calculation", () => {
  it("shows the values, the angle in degrees, the standard value of g and when it holds", async () => {
    const r = await call("solve_equation", { equation: "projectile-range", values: { v0: 20, theta: Math.PI / 4 } });
    expect(r.content[0].text).toMatch(/R = 40\.7886 m/);
    expect(r.content[0].text).toContain("(45°)");
    expect(r.content[0].text).toContain("9.80665 m/s² (standard value)");
    expect(r.content[0].text).toContain("Holds when:");
    const view = r._meta[VIEW_META_KEY];
    expect(view.type).toBe("calculation");
    expect(view.substitutionHtml).toContain("20");
    expect(JSON.stringify(view)).not.toContain("katex-error");
  });
});

describe("an equation without a Hebrew text", () => {
  it("comes back in English, set left to right", async () => {
    const r = await call("show_equation", { equation: "skin-depth", locale: "he" });
    expect(r._meta[VIEW_META_KEY]).toMatchObject({ dir: "ltr" });
    expect(r._meta[VIEW_META_KEY].labels.symbols).toBe("Symbols");
  });
});

describe("a timeline by name", () => {
  it.each(["Emmy Noether", "Noether", "emmy-noether", "אמי נתר", "physicists/emmy-noether"])("finds %s", async (of) => {
    const r = await call("show_timeline", { of });
    expect(r.isError, r.content[0].text).toBeFalsy();
    expect(r.structuredContent.url).toContain("/physicists/emmy-noether");
  });
  it("asks which one when a name fits several, and suggests when it fits none", async () => {
    expect((await call("show_timeline", { of: "zzzqqq" })).isError).toBe(true);
    expect((await call("show_timeline", { of: "Einstien" })).content[0].text).toContain("Albert Einstein");
  });
});
