import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/rate-limit", () => ({
  enforceIpRateLimit: vi.fn(),
  getClientIp: () => "203.0.113.7",
}));
// The two modules that read the database.
vi.mock("@/lib/present/markdown", () => ({ contentMarkdown: vi.fn() }));
vi.mock("@/lib/present/load", () => ({ loadExportable: vi.fn() }));
vi.mock("@/lib/problems/equation-strings", () => ({
  getEquationStringsOrEnglish: vi.fn(),
  getEquationDetails: vi.fn(),
}));
vi.mock("@/lib/content/fetch", () => ({ getContentEntry: vi.fn() }));

import { DELETE, GET, OPTIONS, POST } from "@/app/api/mcp/route";
import { getContentEntry } from "@/lib/content/fetch";
import { VIEW_META_KEY } from "@/lib/mcp/widgets/views";
import { loadExportable } from "@/lib/present/load";
import { getEquationDetails, getEquationStringsOrEnglish } from "@/lib/problems/equation-strings";
import { contentMarkdown } from "@/lib/present/markdown";
import { enforceIpRateLimit } from "@/lib/rate-limit";

let nextId = 1;
async function rpc(method: string, params?: object) {
  const res = await POST(
    new Request("http://localhost/api/mcp", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
    }),
  );
  return { res, body: await res.json() };
}

const call = async (name: string, args: object) =>
  (await rpc("tools/call", { name, arguments: args })).body.result as {
    isError?: boolean;
    content: { type: string; text: string }[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    structuredContent?: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    _meta?: Record<string, any>;
  };

describe("/api/mcp", () => {
  beforeEach(() => {
    vi.mocked(enforceIpRateLimit).mockReset().mockResolvedValue({ ok: true, count: 1, retryAfterSeconds: 60 });
    vi.mocked(contentMarkdown).mockReset().mockResolvedValue(null);
    vi.mocked(loadExportable).mockReset().mockResolvedValue(null);
    vi.mocked(getEquationStringsOrEnglish).mockReset().mockResolvedValue(null);
    vi.mocked(getEquationDetails).mockReset().mockResolvedValue({});
    vi.mocked(getContentEntry).mockReset().mockResolvedValue(null);
  });

  it.each(["application/json", "text/event-stream", "*/*", null])("answers a client that sends Accept: %s", async (accept) => {
    const headers = new Headers({ "content-type": "application/json" });
    if (accept) headers.set("accept", accept);
    const res = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        headers,
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
      }),
    );
    expect(res.status).toBe(200);
    expect((await res.json()).result.tools.length).toBeGreaterThan(10);
  });

  it("introduces itself without a session", async () => {
    const { res, body } = await rpc("initialize", {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "test", version: "1" },
    });
    expect(res.status).toBe(200);
    expect(res.headers.get("mcp-session-id")).toBeNull();
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
    expect(body.result.serverInfo.name).toBe("physics-explained");
    expect(body.result.instructions).toContain("get_lesson_outline");
  });

  it("offers read-only tools, each titled and annotated as the directories require, and the prompts", async () => {
    const tools = (await rpc("tools/list")).body.result.tools as {
      name: string;
      title?: string;
      description: string;
      annotations: { readOnlyHint: boolean; destructiveHint: boolean; openWorldHint: boolean };
      _meta?: { ui?: { resourceUri?: string } };
    }[];
    expect(tools.map((t) => t.name)).toEqual([
      "search",
      "fetch",
      "list_topics",
      "get_article",
      "get_term",
      "get_physicist",
      "get_lesson_outline",
      "show_equation",
      "solve_equation",
      "plot_function",
      "show_timeline",
      "show_figure",
      "get_constant",
      "show_examples",
    ]);
    for (const tool of tools) {
      expect(tool.title, tool.name).toBeTruthy();
      expect(tool.name.length).toBeLessThanOrEqual(64);
      expect(tool.annotations, tool.name).toMatchObject({
        readOnlyHint: true,
        destructiveHint: false,
        openWorldHint: false,
      });
    }
    const withView = tools.filter((t) => t._meta?.ui?.resourceUri).map((t) => t.name);
    expect(withView).toEqual(["show_equation", "solve_equation", "plot_function", "show_timeline", "show_figure", "show_examples"]);
    const prompts = (await rpc("prompts/list")).body.result.prompts as { name: string }[];
    expect(prompts.map((p) => p.name)).toEqual(["lesson_presentation", "worksheet", "quiz", "worked_calculation", "explore_experiment"]);
  });

  it("searches the registries", async () => {
    const result = await call("search", { query: "simple pendulum", kind: "topic" });
    expect(result.isError).toBeUndefined();
    expect(result.structuredContent.results[0]).toMatchObject({
      id: "classical-mechanics/the-simple-pendulum",
      kind: "topic",
      url: "https://physics.it.com/classical-mechanics/the-simple-pendulum",
    });
    // ChatGPT's connectors read the same object from the text.
    expect(JSON.parse(result.content[0].text)).toEqual(result.structuredContent);
    const equations = await call("search", { query: "coulomb", kind: "equation" });
    expect(equations.structuredContent.results.map((r: { id: string }) => r.id)).toContain("equations/coulombs-law");
    expect((await call("search", { query: "zzzqqq" })).structuredContent).toEqual({ results: [] });
  });

  it("fetches a page by a search result's id", async () => {
    vi.mocked(contentMarkdown).mockResolvedValue("# Entropy\n\nText.\n");
    const page = (await call("fetch", { id: "dictionary/entropy" })).structuredContent;
    expect(page).toMatchObject({
      id: "dictionary/entropy",
      title: "Entropy",
      url: "https://physics.it.com/dictionary/entropy",
    });
    expect(page.text).toContain("Text.");
    const equation = (await call("fetch", { id: "equations/coulombs-law" })).structuredContent;
    expect(equation.text).toContain("F = k");
    expect((await call("fetch", { id: "nope" })).isError).toBe(true);
  });

  it("serves the widget as an MCP Apps resource with its font and frame origin declared", async () => {
    const { resources } = (await rpc("resources/list")).body.result;
    expect(resources).toHaveLength(1);
    const { uri } = resources[0];
    expect(uri).toMatch(/^ui:\/\/physics-explained\/view-/);
    const [content] = (await rpc("resources/read", { uri })).body.result.contents;
    expect(content.mimeType).toBe("text/html;profile=mcp-app");
    expect(content.text).toContain('<div id="root">');
    expect(content._meta.ui.csp).toEqual({
      resourceDomains: ["https://physics.it.com"],
      frameDomains: ["https://physics.it.com"],
    });
    expect(content._meta["openai/widgetDomain"]).toBe("https://physics.it.com");
    // Claude's sandbox host, fixed so the figure pages can name it in frame-ancestors.
    expect(content._meta.ui.domain).toMatch(/^[0-9a-f]{32}\.claudemcpcontent\.com$/);
    const { embedFrameAncestors } = await import("@/lib/security/response-headers.mjs");
    expect(embedFrameAncestors()).toContain(`https://${content._meta.ui.domain}`);
  });

  it("shows an equation as text, as data and as a card", async () => {
    vi.mocked(getEquationStringsOrEnglish).mockResolvedValue({
      strings: {
        name: "Range of a Projectile",
        whatItSolves: "How far it lands.",
        whenToUse: "Level ground.",
        whenNotTo: "With drag.",
        commonMistakes: "Degrees for radians.",
      },
      inEnglish: false,
    });
    vi.mocked(getEquationDetails).mockResolvedValue({ symbols: { R: "Range." }, validity: "No air." });
    const result = await call("show_equation", { equation: "projectile range" });
    expect(result.isError).toBeUndefined();
    expect(result.content[0].text).toContain("# Range of a Projectile");
    expect(result.content[0].text).toContain("Source: https://physics.it.com/equations/projectile-range");
    expect(result.structuredContent).toMatchObject({
      slug: "projectile-range",
      canSolveFor: ["R", "v0", "theta"],
      url: "https://physics.it.com/equations/projectile-range",
    });
    expect(result.structuredContent.symbols[0]).toMatchObject({ key: "R", unit: "m", meaning: "Range." });
    const view = result._meta?.[VIEW_META_KEY];
    expect(view).toMatchObject({ type: "equation", dir: "ltr", name: "Range of a Projectile", validity: [{ text: "No air." }] });
    expect(view.formulaHtml).toContain("katex");
    // The markup is for the widget only: the model's copy stays LaTeX.
    expect(JSON.stringify(result.structuredContent)).not.toContain("katex");
  });

  it("shows an equation without stored text, in Hebrew right to left, and refuses an unknown one", async () => {
    const result = await call("show_equation", { equation: "equations/coulombs-law", locale: "he" });
    expect(result.structuredContent.name).toBe("Coulombs Law");
    expect(result._meta?.[VIEW_META_KEY]).toMatchObject({ dir: "rtl" });
    expect(result.structuredContent.url).toBe("https://physics.it.com/he/equations/coulombs-law");
    const missing = await call("show_equation", { equation: "zzzqqq" });
    expect(missing.isError).toBe(true);
  });

  it("solves an equation and says what it used", async () => {
    const result = await call("solve_equation", {
      equation: "projectile-range",
      values: { v0: 20, theta: Math.PI / 4 },
    });
    expect(result.structuredContent).toMatchObject({ solvedFor: "R", unit: "m", formatted: "40.7886 m" });
    expect(result.content[0].text).toContain("g = 9.80665 m/s² (standard value)");
    const missing = await call("solve_equation", { equation: "projectile-range", solve_for: "v0", values: {} });
    expect(missing.isError).toBe(true);
    expect(missing.content[0].text).toContain("R (m)");
  });

  it("plots curves, and refuses what is not plain arithmetic", async () => {
    const result = await call("plot_function", {
      curves: [{ expr: "A*sin(x)", label: "wave" }],
      from: 0,
      to: 6.283185307,
      params: { A: 2 },
      x_label: "x (rad)",
    });
    expect(result.structuredContent.curves[0]).toMatchObject({ label: "wave", max: { value: 2 } });
    const view = result._meta?.[VIEW_META_KEY];
    expect(view).toMatchObject({ type: "graph", kind: "function", xLabel: "x (rad)" });
    expect(view.series[0].points).toHaveLength(401);
    // The samples go to the widget, not into what the model reads.
    expect(JSON.stringify(result.structuredContent).length).toBeLessThan(600);
    const circle = await call("plot_function", { parametric: { x: "cos(t)", y: "sin(t)" }, from: 0, to: 6.3 });
    expect(circle.structuredContent.kind).toBe("parametric");
    expect((await call("plot_function", { curves: [{ expr: "import('fs')" }], from: 0, to: 1 })).isError).toBe(true);
    expect((await call("plot_function", { from: 0, to: 1 })).isError).toBe(true);
  });

  it("builds a physicist's timeline from the stored works", async () => {
    vi.mocked(getContentEntry).mockResolvedValue({
      kind: "physicist",
      slug: "isaac-newton",
      locale: "en",
      title: "Isaac Newton",
      subtitle: null,
      blocks: [],
      asideBlocks: [],
      meta: {
        majorWorks: [{ title: "Principia", year: "1687", description: "Laws of motion." }],
        contributions: ["built the first reflecting telescope (1668)", "no date on this one"],
      },
      sourceHash: null,
      updatedAt: null,
      localeFallback: false,
    });
    const result = await call("show_timeline", { of: "physicists/isaac-newton" });
    expect(result.structuredContent.events.map((e: { year: number }) => e.year)).toEqual([1642, 1668, 1687, 1727]);
    expect(result.structuredContent.events[1]).toMatchObject({ when: "1668", title: "Built the first reflecting telescope" });
    expect(result.content[0].text).toContain("**1687** — Principia: Laws of motion.");
    expect(result._meta?.[VIEW_META_KEY]).toMatchObject({ type: "timeline", title: "Isaac Newton" });
    expect((await call("show_timeline", { of: "physicists/nobody" })).isError).toBe(true);
  });

  it("answers a physicist's timeline in Hebrew when the biography is in Hebrew", async () => {
    const entry = {
      kind: "physicist" as const,
      slug: "isaac-newton",
      title: "אייזק ניוטון",
      subtitle: null,
      blocks: [],
      asideBlocks: [],
      meta: { majorWorks: [{ title: "פרינקיפיה", year: "1687", description: "חוקי התנועה." }] },
      sourceHash: null,
      updatedAt: null,
    };
    vi.mocked(getContentEntry).mockResolvedValue({ ...entry, locale: "he", localeFallback: false });
    const result = await call("show_timeline", { of: "physicists/isaac-newton", locale: "he" });
    const titles = result.structuredContent.events.map((e: { title: string }) => e.title);
    expect(titles[0]).toMatch(/^נולד/);
    expect(titles.at(-1)).toMatch(/^נפטר/);
    expect(result.content[0].text).toContain("**1687** — פרינקיפיה: חוקי התנועה.");
    expect(result.content[0].text).toContain("מקור: https://physics.it.com/he/physicists/isaac-newton");
    expect(result._meta?.[VIEW_META_KEY]).toMatchObject({ type: "timeline", title: "אייזק ניוטון", dir: "rtl" });

    // A woman's timeline takes the feminine forms.
    const noether = await call("show_timeline", { of: "physicists/emmy-noether", locale: "he" });
    expect(noether.structuredContent.events[0].title).toBe("נולדה");
    expect(noether.structuredContent.events.at(-1).title).toBe("נפטרה");
    expect(noether._meta?.[VIEW_META_KEY].subtitle).toMatch(/^גרמנית, /);

    // No Hebrew biography yet: the page falls back to English, and so do the words.
    vi.mocked(getContentEntry).mockResolvedValue({ ...entry, title: "Isaac Newton", locale: "en", localeFallback: true });
    const fallback = await call("show_timeline", { of: "physicists/isaac-newton", locale: "he" });
    expect(fallback.structuredContent.events[0].title).toMatch(/^Born/);
    expect(fallback._meta?.[VIEW_META_KEY]).toMatchObject({ dir: "ltr" });
  });

  it("shows a live figure as text, as data and as a frame for the widget", async () => {
    const result = await call("show_figure", { figure: "damped pendulum" });
    expect(result.isError).toBeUndefined();
    const live = "https://physics.it.com/embed/figure/DampedPendulumScene";
    expect(result.content[0].text).toContain("# Damped pendulum");
    expect(result.content[0].text).toContain(`Open it live: ${live}`);
    expect(result.structuredContent).toMatchObject({
      id: "figures/DampedPendulumScene",
      kind: "figure",
      title: "Damped pendulum",
      liveUrl: live,
    });
    expect(result.structuredContent.url).toMatch(/^https:\/\/physics\.it\.com\/classical-mechanics\//);
    expect(result._meta?.[VIEW_META_KEY]).toMatchObject({
      type: "figure",
      kind: "figure",
      dir: "ltr",
      embedUrl: live,
      url: result.structuredContent.url,
    });
    const play = await call("show_figure", { figure: "play/black-hole", locale: "he" });
    expect(play.structuredContent).toMatchObject({ kind: "playground", url: "https://physics.it.com/he/play/black-hole" });
    expect(play._meta?.[VIEW_META_KEY]).toMatchObject({
      dir: "rtl",
      embedUrl: "https://physics.it.com/he/embed/play/black-hole",
    });
  });

  it("answers an unknown figure with the closest ones, and finds figures through search and fetch", async () => {
    const missing = await call("show_figure", { figure: "pendulum zzzqqq" });
    expect(missing.isError).toBe(true);
    expect(missing.content[0].text).toMatch(/Closest: figures\/\w+/);
    expect((await call("show_figure", { figure: "zzzqqq" })).content[0].text).toContain('kind "figure"');
    const found = await call("search", { query: "damped pendulum", kind: "figure" });
    expect(found.structuredContent.results[0]).toMatchObject({ id: "figures/DampedPendulumScene", kind: "figure" });
    const page = (await call("fetch", { id: "figures/DampedPendulumScene" })).structuredContent;
    expect(page).toMatchObject({ id: "figures/DampedPendulumScene", title: "Damped pendulum" });
    expect(page.url).toMatch(/^https:\/\/physics\.it\.com\/classical-mechanics\//);
    expect(page.metadata.live).toBe("https://physics.it.com/embed/figure/DampedPendulumScene");
    expect((await call("fetch", { id: "figures/NoSuchScene" })).isError).toBe(true);
  });

  it("opens a figure with settings the assistant chose, once they pass the scene's schema", async () => {
    const plain = await call("show_figure", { figure: "figures/DampedPendulumScene" });
    expect(plain.structuredContent.applied).toBeNull();
    expect(plain.structuredContent.params).toEqual([
      { name: "theta0", type: "number", description: "Initial angle (rad)", min: -1.5, max: 1.5, options: null },
      { name: "length", type: "number", description: "Pendulum length (m)", min: 0.1, max: 5, options: null },
    ]);
    expect(plain.content[0].text).not.toMatch(/theta0|params|FIG\./);
    expect(JSON.stringify(plain)).not.toContain("figLabel");

    const set = await call("show_figure", { figure: "figures/DampedPendulumScene", params: { theta0: 1.2, length: 2 } });
    expect(set.isError).toBeUndefined();
    expect(set.structuredContent.applied).toEqual({ theta0: 1.2, length: 2 });
    const live: string = set.structuredContent.liveUrl;
    expect(live).toMatch(/^https:\/\/physics\.it\.com\/embed\/figure\/DampedPendulumScene\?p=[A-Za-z0-9_-]+$/);
    expect(JSON.parse(Buffer.from(new URL(live).searchParams.get("p")!, "base64url").toString())).toEqual({
      length: 2,
      theta0: 1.2,
    });
    expect(set._meta?.[VIEW_META_KEY]).toMatchObject({ embedUrl: live });
    expect(set.content[0].text).toContain("Shown with: theta0 = 1.2, length = 2");

    // Out of range, an unknown name, a wrong type: an error that lists what is allowed, and no address.
    for (const params of [{ theta0: 9 }, { gravity: 3 }, { theta0: "1" }, { theta0: 1, __proto__x: 1 }]) {
      const bad = await call("show_figure", { figure: "figures/DampedPendulumScene", params });
      expect(bad.isError, JSON.stringify(params)).toBe(true);
      expect(bad.content[0].text).toContain("Allowed: theta0: number from -1.5 to 1.5");
      expect(bad.content[0].text).not.toContain("?p=");
    }
    // A figure without a schema, and a playground, take none.
    const none = await call("show_figure", { figure: "figures/ActionReactionScene", params: { mass: 2 } });
    expect(none.isError).toBe(true);
    expect(none.content[0].text).toContain("takes no settings");
    expect((await call("show_figure", { figure: "figures/ActionReactionScene" })).structuredContent.params).toEqual([]);
    expect((await call("show_figure", { figure: "play/black-hole", params: { speed: 2 } })).isError).toBe(true);
    // An empty object is the same as none.
    expect((await call("show_figure", { figure: "play/black-hole", params: {} })).isError).toBeUndefined();
  });

  it("returns constants with their source", async () => {
    const result = await call("get_constant", { name: "Planck constant" });
    expect(result.structuredContent.constants[0]).toMatchObject({
      id: "planck-constant",
      value: 6.62607015e-34,
      exact: true,
      unit: "J/Hz",
    });
    expect(result.content[0].text).toContain("CODATA 2022");
    expect((await call("get_constant", { name: "phlogiston" })).isError).toBe(true);
  });

  it("reads an article, from a path or a pasted address, in the language asked for", async () => {
    vi.mocked(contentMarkdown).mockResolvedValue("# Time dilation\n");
    const result = await call("get_article", {
      path: "https://physics.it.com/he/relativity/time-dilation",
      locale: "he",
    });
    expect(result.content[0].text).toBe("# Time dilation\n");
    expect(contentMarkdown).toHaveBeenCalledWith(["relativity", "time-dilation"], "he", expect.anything());
  });

  it("reads terms and physicists by slug", async () => {
    vi.mocked(contentMarkdown).mockResolvedValue("# x\n");
    await call("get_term", { slug: "entropy" });
    expect(contentMarkdown).toHaveBeenLastCalledWith(["dictionary", "entropy"], "en", expect.anything());
    await call("get_physicist", { slug: "/physicists/isaac-newton" });
    expect(contentMarkdown).toHaveBeenLastCalledWith(["physicists", "isaac-newton"], "en", expect.anything());
    await call("get_physicist", { slug: "isaac-newton", locale: "he" });
    expect(contentMarkdown).toHaveBeenLastCalledWith(["physicists", "isaac-newton"], "he", expect.anything());
  });

  it("answers an unknown page with an error the assistant can act on", async () => {
    const result = await call("get_term", { slug: "nope" });
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain("search");
    expect((await call("get_article", { path: "dictionary/entropy" })).isError).toBe(true);
    expect((await call("list_topics", { branch: "alchemy" })).isError).toBe(true);
  });

  it("outlines a lesson with the class mode address", async () => {
    vi.mocked(loadExportable).mockResolvedValue({
      kind: "topic",
      slug: "relativity/time-dilation",
      pagePath: "/relativity/time-dilation",
      locale: "en",
      title: "Time dilation",
      subtitle: null,
      blocks: [{ type: "paragraph", inlines: ["Moving clocks run slow. More."] }],
      questions: [],
      localeFallback: false,
    });
    const result = await call("get_lesson_outline", { path: "relativity/time-dilation" });
    const outline = result.content[0].text;
    expect(outline).toContain("# Lesson outline: Time dilation");
    expect(outline).toContain("https://physics.it.com/present/relativity/time-dilation");
    expect(outline).toContain("- Moving clocks run slow.");
  });

  it("refuses arguments of the wrong shape", async () => {
    const { body } = await rpc("tools/call", { name: "search", arguments: { query: "" } });
    expect(body.result?.isError ?? body.error !== undefined).toBeTruthy();
  });

  it("fills a prompt", async () => {
    const { body } = await rpc("prompts/get", {
      name: "lesson_presentation",
      arguments: { topic: "entropy", minutes: "30" },
    });
    const text = body.result.messages[0].content.text as string;
    expect(text).toContain('30-minute lesson on "entropy"');
    expect(text).toContain("get_lesson_outline");
  });

  it("answers 429 past the rate limit, before doing any work", async () => {
    vi.mocked(enforceIpRateLimit).mockResolvedValue({ ok: false, count: 301, retryAfterSeconds: 60 });
    const { res, body } = await rpc("tools/list");
    expect(res.status).toBe(429);
    expect(res.headers.get("retry-after")).toBe("60");
    expect(body.error.message).toContain("Too many requests");
    expect(vi.mocked(enforceIpRateLimit).mock.calls[0][0]).toMatchObject({
      routeKey: "mcp",
      ip: "203.0.113.7",
    });
  });

  it("still serves when the limiter itself throws", async () => {
    vi.mocked(enforceIpRateLimit).mockRejectedValue(new Error("IP_PEPPER is not set"));
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await rpc("tools/list")).res.status).toBe(200);
    error.mockRestore();
  });

  it("takes POST only, and answers a preflight", async () => {
    expect(GET().status).toBe(405);
    expect(DELETE().status).toBe(405);
    const preflight = OPTIONS();
    expect(preflight.status).toBe(204);
    expect(preflight.headers.get("access-control-allow-methods")).toContain("POST");
  });
});
