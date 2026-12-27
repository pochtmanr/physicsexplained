import { buildFigureCaptionsModule, GENERATED_PATH } from "@/scripts/mcp/build-figure-captions";
import { EDITED_FIGURES } from "@/lib/mcp/display";
import { FIGURE_CAPTIONS_EN } from "@/lib/mcp/figure-captions-en.generated";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PLAYGROUND_SLUGS } from "@/app/[locale]/play/_components/playground-meta";
import { SCENE_CATALOG } from "@/lib/ask/scene-catalog";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { checkFigureParams, figureParamSpecs } from "@/lib/embed/figure-params";
import { searchCatalog } from "@/lib/mcp/catalog";
import { FIGURE_CAPTIONS_HE } from "@/lib/mcp/figure-captions-he";
import { FROM_ARTICLES } from "@/lib/mcp/figure-captions-he/from-articles";
import {
  EMBED_PLAYGROUND_SLUGS,
  embeddableFigures,
  figureCard,
  figureMarkdown,
  getFigure,
  resolveFigure,
  sceneName,
  suggestFigures,
} from "@/lib/mcp/figures";
import { isPublished } from "@/lib/seo/published";

const figures = embeddableFigures().filter((f) => f.kind === "figure");
const playgrounds = embeddableFigures().filter((f) => f.kind === "playground");

describe("the figures on offer", () => {
  it("are scenes of published articles, each with a caption of its own", () => {
    expect(figures.length).toBeGreaterThan(300);
    for (const figure of figures) {
      const meta = GENERATED_SCENE_META[figure.key];
      expect(meta, figure.key).toBeDefined();
      expect(meta.topicSlug, figure.key).toBeTruthy();
      expect(isPublished("topic", meta.topicSlug!), figure.key).toBe(true);
      expect(figure.pagePath).toBe(`/${meta.topicSlug}`);
      expect(`${figure.title} ${figure.caption}`.length, figure.key).toBeGreaterThanOrEqual(12);
      expect(`${figure.title} ${figure.caption}`, figure.key).not.toMatch(/FIG\.|EQ\.|§|\bHUD\b|money shot|\\u[0-9a-f]{4}/i);
      expect(figure.title.length, figure.key).toBeLessThanOrEqual(80);
      expect(figure.caption).not.toMatch(/\\u2014|^FIG\./);
      expect(figure.title, figure.key).toBeTruthy();
    }
  });

  it("leave out scenes no article uses and scenes of unpublished articles", () => {
    const orphan = Object.entries(GENERATED_SCENE_META).find(([, meta]) => meta.topicSlug === null);
    expect(orphan).toBeDefined();
    expect(getFigure(`figures/${orphan![0]}`)).toBeUndefined();
    for (const [id, meta] of Object.entries(GENERATED_SCENE_META)) {
      if (meta.topicSlug && !isPublished("topic", meta.topicSlug)) {
        expect(getFigure(`figures/${id}`), id).toBeUndefined();
      }
    }
  });

  it("include every playground of /play, once", () => {
    expect([...EMBED_PLAYGROUND_SLUGS].sort()).toEqual([...PLAYGROUND_SLUGS].sort());
    expect(playgrounds.map((p) => p.key)).toEqual([...EMBED_PLAYGROUND_SLUGS]);
    expect(figures.some((f) => f.key.endsWith("Playground"))).toBe(false);
    const ids = embeddableFigures().map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("follow the address contract of the embed pages", () => {
    for (const figure of embeddableFigures()) {
      const en = figureCard(figure);
      const he = figureCard(figure, "he");
      if (figure.kind === "figure") {
        expect(figure.id).toBe(`figures/${figure.key}`);
        expect(en.embedUrl).toBe(`https://physics.it.com/embed/figure/${figure.key}`);
        expect(he.embedUrl).toBe(`https://physics.it.com/he/embed/figure/${figure.key}`);
      } else {
        expect(figure.id).toBe(`play/${figure.key}`);
        expect(en.embedUrl).toBe(`https://physics.it.com/embed/play/${figure.key}`);
        expect(he.embedUrl).toBe(`https://physics.it.com/he/embed/play/${figure.key}`);
        expect(en.url).toBe(`https://physics.it.com/play/${figure.key}`);
      }
      expect(he.url).toBe(en.url.replace("https://physics.it.com/", "https://physics.it.com/he/"));
    }
  });
});

describe("finding a figure", () => {
  it("names a scene readably", () => {
    expect(sceneName("AbrahamLorentzPhaseScene")).toBe("Abraham Lorentz Phase");
    expect(sceneName("SweepAreas")).toBe("Sweep Areas");
  });

  it("takes an id, a bare name, an address or words", () => {
    const pendulum = "figures/DampedPendulumScene";
    expect(resolveFigure(pendulum)?.id).toBe(pendulum);
    expect(resolveFigure("DampedPendulumScene")?.id).toBe(pendulum);
    expect(resolveFigure("https://physics.it.com/he/embed/figure/DampedPendulumScene?theme=dark")?.id).toBe(pendulum);
    expect(resolveFigure("damped pendulum")?.id).toBe(pendulum);
    expect(resolveFigure("https://physics.it.com/play/black-hole")?.id).toBe("play/black-hole");
    expect(resolveFigure("black hole")?.id).toBe("play/black-hole");
    expect(resolveFigure("zzzqqq")).toBeUndefined();
  });

  it("suggests by single words when the whole phrase matches nothing", () => {
    expect(resolveFigure("pendulum zzzqqq")).toBeUndefined();
    expect(suggestFigures("pendulum zzzqqq").length).toBeGreaterThan(0);
    expect(suggestFigures("zzzqqq")).toEqual([]);
  });

  it("is in the catalogue search under its own kind only", () => {
    const hits = searchCatalog("damped pendulum", "figure");
    expect(hits[0]).toMatchObject({
      kind: "figure",
      id: "figures/DampedPendulumScene",
      url: expect.stringMatching(/^https:\/\/physics\.it\.com\/classical-mechanics\//),
    });
    expect(searchCatalog("black hole", "figure")[0]).toMatchObject({
      id: "play/black-hole",
      url: "https://physics.it.com/play/black-hole",
    });
    expect(searchCatalog("pendulum", undefined, 25).some((h) => h.kind === "figure")).toBe(false);
  });
});

describe("figureMarkdown", () => {
  it("is a complete answer without the widget", () => {
    const text = figureMarkdown(figureCard(getFigure("figures/DampedPendulumScene")!));
    expect(text).toContain("# Damped pendulum");
    expect(text).toContain("Open it live: https://physics.it.com/embed/figure/DampedPendulumScene");
    expect(text).toMatch(/Article \(.+\): https:\/\/physics\.it\.com\/classical-mechanics\//);
    const play = figureMarkdown(figureCard(getFigure("play/motion-lab")!, "he"), "he");
    expect(play).toContain("# מעבדת התנועה");
    expect(play).toContain("עמוד המעבדה: https://physics.it.com/he/play/motion-lab");
    expect(play).toContain("מעבדה אינטראקטיבית");
    const figure = figureMarkdown(figureCard(getFigure("figures/CarnotCycleScene")!, "he"), "he");
    expect(figure).toContain("איור אינטראקטיבי");
    expect(figure).toContain("מחזור קרנו: שתי איזותרמות ושתי אדיאבטות");
    expect(figure).toContain("לפתיחה חיה: https://physics.it.com/he/embed/figure/CarnotCycleScene");
  });
});

describe("Hebrew captions", () => {
  const HEBREW = /[\u0590-\u05ff]/;

  it("exist for every figure on offer, and for no other", () => {
    for (const figure of embeddableFigures()) {
      expect(figure.titleHe, figure.id).toBeTruthy();
      expect(`${figure.titleHe} ${figure.captionHe}`, figure.id).toMatch(HEBREW);
    }
    const offered = new Set(figures.map((f) => f.key));
    for (const key of Object.keys(FIGURE_CAPTIONS_HE)) expect(offered.has(key), key).toBe(true);
  });

  it("close every left-to-right run they open, and carry no figure number", () => {
    for (const [key, caption] of Object.entries(FIGURE_CAPTIONS_HE)) {
      expect(caption.split("\u2066").length, key).toBe(caption.split("\u2069").length);
      expect(caption, key).not.toMatch(/^(איור|FIG)[\s.]*\d/);
    }
  });

  it("are the article's own words where the article is in Hebrew", () => {
    const squash = (text: string) => text.replace(/\\u2014/g, "\u2014").replace(/\s+/g, " ");
    for (const [key, caption] of Object.entries(FROM_ARTICLES)) {
      const figure = getFigure(`figures/${key}`);
      expect(figure, key).toBeDefined();
      const source = readFileSync(
        join(process.cwd(), "app/[locale]/(topics)", figure!.pagePath, "content.he.mdx"),
        "utf8",
      );
      expect(squash(source), key).toContain(squash(caption));
    }
  });

  it("are what a Hebrew card shows and what Hebrew words find", () => {
    const carnot = getFigure("figures/CarnotCycleScene")!;
    const hebrew = figureCard(carnot, "he");
    expect(`${hebrew.title}. ${hebrew.caption}`).toBe(FIGURE_CAPTIONS_HE.CarnotCycleScene);
    expect(figureCard(carnot).caption).toBe(carnot.caption);
    expect(suggestFigures("מחזור קרנו").some((f) => f.id === "figures/CarnotCycleScene")).toBe(true);
    // The article is named in Hebrew where the site has a Hebrew title for it.
    const pendulum = getFigure("figures/DampedPendulumScene")!;
    expect(figureCard(pendulum, "he").articleTitle).toBe("מתנדים בכל מקום");
    expect(figureCard(pendulum).articleTitle).toBe("Oscillators Everywhere");
  });
});

describe("settings on more figures", () => {
  // The orbital playground keeps a schema of its own (a list of bodies), which is not offered.
  const curated = SCENE_CATALOG.filter((entry) => entry.id !== "OrbitalMechanicsPlayground");
  const names = (id: string) => figureParamSpecs(id).map((spec) => spec.name);

  it("lists the settings of the scenes that take them", () => {
    expect(names("PhasePortrait")).toEqual(["theta0", "length"]);
    expect(names("EllipseConstruction")).toEqual(["a", "e", "T"]);
    expect(names("SweepAreas")).toEqual(["a", "e", "T", "wedges"]);
    expect(names("InverseSquareScene")).toEqual(["a", "e", "T"]);
    expect(names("VisVivaScene")).toEqual(["a", "e", "T"]);
    expect(names("TravellingWaveScene")).toEqual(["amplitude", "wavelength", "frequency"]);
    expect(names("PoiseuilleProfileScene")).toEqual(["initialViscosity"]);
    expect(names("PrismSpectrumScene")).toEqual(["initialA", "initialB"]);
    expect(figureParamSpecs("TravellingWaveScene")[1]).toEqual({
      name: "wavelength",
      type: "number",
      description: "Wavelength (m)",
      min: 0.5,
      max: 4,
      options: null,
    });
    expect(figureParamSpecs("StringModesScene")).toEqual([
      {
        name: "startInFourier",
        type: "boolean",
        description: "Start with the plucked string built from modes, not a single mode",
        min: null,
        max: null,
        options: null,
      },
    ]);
    expect(figureParamSpecs("SymmetryTriptychScene")[0]).toMatchObject({
      name: "mode",
      type: "choice",
      options: ["time", "space", "rotation", "auto"],
    });
  });

  it("accepts values in range and keeps only what was asked for", () => {
    expect(checkFigureParams("TravellingWaveScene", { wavelength: 3, frequency: 1.5 })).toEqual({
      ok: true,
      params: { wavelength: 3, frequency: 1.5 },
    });
    expect(checkFigureParams("SweepAreas", { e: 0.8, wedges: 12 })).toEqual({ ok: true, params: { e: 0.8, wedges: 12 } });
    expect(checkFigureParams("StringModesScene", { startInFourier: true })).toEqual({
      ok: true,
      params: { startInFourier: true },
    });
    expect(checkFigureParams("SymmetryTriptychScene", { mode: "rotation" })).toEqual({
      ok: true,
      params: { mode: "rotation" },
    });
    // The schema's own default for the other field stays out of the address.
    expect(checkFigureParams("PhasePortrait", { theta0: 1 })).toEqual({ ok: true, params: { theta0: 1 } });
  });

  it.each([
    ["TravellingWaveScene", { wavelength: 0.2 }],
    ["TravellingWaveScene", { speed: 2 }],
    ["SweepAreas", { e: 0.95 }],
    ["SweepAreas", { wedges: 6.5 }],
    ["VisVivaScene", { a: 0.5 }],
    ["PhasePortrait", { theta0: 0 }],
    ["EllipseConstruction", { e: 1 }],
    ["PoiseuilleProfileScene", { initialViscosity: 0.0001 }],
    ["PrismSpectrumScene", { initialA: 2 }],
    ["StringModesScene", { startInFourier: "yes" }],
    ["SymmetryTriptychScene", { mode: "gauge" }],
  ])("refuses %s with %j and says what is allowed", (id, raw) => {
    const result = checkFigureParams(id, raw);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain(`Allowed: ${names(id)[0]}: `);
  });

  it("offers every field of every schema: none is of a kind that hides the scene's settings", () => {
    for (const entry of curated) {
      expect(names(entry.id), entry.id).toEqual(Object.keys(entry.paramsSchema.shape));
    }
    expect(curated.filter((entry) => names(entry.id).length > 0).length).toBeGreaterThanOrEqual(11);
  });

  it("describes every setting, and every scene with settings is a figure on offer", () => {
    for (const entry of curated) {
      const specs = figureParamSpecs(entry.id);
      if (specs.length === 0) continue;
      for (const spec of specs) expect(spec.description, `${entry.id}.${spec.name}`).toBeTruthy();
      const figure = getFigure(`figures/${entry.id}`);
      expect(figure, entry.id).toBeDefined();
      expect(figureCard(figure!).params).toEqual(specs);
    }
  });

  it("keeps the article's own values inside every range", () => {
    for (const entry of curated) {
      const props = GENERATED_SCENE_META[entry.id]?.defaultProps;
      if (!props || names(entry.id).length === 0) continue;
      const own = Object.fromEntries(Object.entries(props).filter(([name]) => names(entry.id).includes(name)));
      expect(checkFigureParams(entry.id, own), entry.id).toMatchObject({ ok: true });
    }
  });
});

describe("the captions collected from the articles", () => {
  it("are up to date (pnpm mcp:build-captions)", () => {
    expect(readFileSync(GENERATED_PATH, "utf8")).toBe(buildFigureCaptionsModule());
  });

  it("are edited only for figures that exist", () => {
    for (const id of EDITED_FIGURES) expect(FIGURE_CAPTIONS_EN, id).toHaveProperty(id);
  });

  it("give every search hit a summary", () => {
    for (const hit of searchCatalog("field", "figure", 25)) expect(hit.summary, hit.id).toBeTruthy();
  });
});
