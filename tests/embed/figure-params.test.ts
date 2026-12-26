import { describe, expect, it } from "vitest";
import { SCENE_CATALOG } from "@/lib/ask/scene-catalog";
import {
  checkFigureParams,
  decodeFigureParams,
  describeFigureParam,
  encodeFigureParams,
  FIGURE_PARAMS_MAX_LENGTH,
  figureParamSpecs,
  withFigureParams,
} from "@/lib/embed/figure-params";
import { embeddableFigures, figureCard, figureMarkdown, getFigure } from "@/lib/mcp/figures";

const PENDULUM = "DampedPendulumScene";
const b64 = (value: unknown) => Buffer.from(typeof value === "string" ? value : JSON.stringify(value)).toString("base64url");

describe("the settings a figure accepts", () => {
  it("come from the scene's schema in SCENE_CATALOG", () => {
    expect(figureParamSpecs(PENDULUM)).toEqual([
      { name: "theta0", type: "number", description: "Initial angle (rad)", min: -1.5, max: 1.5, options: null },
      { name: "length", type: "number", description: "Pendulum length (m)", min: 0.1, max: 5, options: null },
    ]);
    expect(describeFigureParam(figureParamSpecs(PENDULUM)[0])).toBe("theta0: number from -1.5 to 1.5, Initial angle (rad)");
  });

  it("are none for a scene with an empty schema, without one, or with fields that are not plain values", () => {
    expect(figureParamSpecs("ActionReactionScene")).toEqual([]);
    expect(figureParamSpecs("NoSuchScene")).toEqual([]);
    expect(figureParamSpecs("constructor")).toEqual([]);
    // The orbital playground's schema holds a list of bodies: not offered.
    expect(figureParamSpecs("OrbitalMechanicsPlayground")).toEqual([]);
  });

  it("every number offered has both bounds", () => {
    for (const { id } of SCENE_CATALOG) {
      for (const spec of figureParamSpecs(id)) {
        if (spec.type === "number") {
          expect(Number.isFinite(spec.min), `${id}.${spec.name}`).toBe(true);
          expect(Number.isFinite(spec.max), `${id}.${spec.name}`).toBe(true);
        }
      }
    }
  });

  it("are on the figure's card, and on no playground's", () => {
    const withSettings = embeddableFigures().filter((f) => figureCard(f).params.length > 0);
    expect(withSettings.map((f) => f.id)).toContain("figures/DampedPendulumScene");
    expect(withSettings.every((f) => f.kind === "figure")).toBe(true);
  });
});

describe("checkFigureParams", () => {
  it("accepts values in range and keeps only what was asked for", () => {
    expect(checkFigureParams(PENDULUM, { theta0: 1.2 })).toEqual({ ok: true, params: { theta0: 1.2 } });
    expect(checkFigureParams(PENDULUM, { theta0: -1.5, length: 5 })).toEqual({
      ok: true,
      params: { theta0: -1.5, length: 5 },
    });
  });

  it.each([
    [{ theta0: 1.6 }],
    [{ length: 0 }],
    [{ theta0: "1" }],
    [{ theta0: null }],
    [{ theta0: [1] }],
    [{ theta0: { valueOf: 1 } }],
    [{ theta0: 1, extra: 1 }],
    [{ constructor: 1 }],
    [JSON.parse('{"__proto__": {"theta0": 1}}')],
    [[1, 2]],
    ["theta0=1"],
    [null],
    [undefined],
  ])("rejects %j and says what is allowed", (raw) => {
    const result = checkFigureParams(PENDULUM, raw);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain("Allowed: theta0: number from -1.5 to 1.5");
  });

  it("rejects numbers that are not finite", () => {
    expect(checkFigureParams(PENDULUM, { theta0: Number.NaN }).ok).toBe(false);
    expect(checkFigureParams(PENDULUM, { length: Number.POSITIVE_INFINITY }).ok).toBe(false);
  });

  it("rejects any settings for a scene that takes none", () => {
    expect(checkFigureParams("ActionReactionScene", { a: 1 })).toEqual({ ok: false, error: "This figure takes no settings." });
    expect(checkFigureParams("NoSuchScene", {}).ok).toBe(false);
    expect(checkFigureParams("OrbitalMechanicsPlayground", { speed: 2 }).ok).toBe(false);
  });
});

describe("the ?p= value", () => {
  it("is base64url JSON and survives the round trip", () => {
    const value = encodeFigureParams({ theta0: 1.2, length: 2 });
    expect(value).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(JSON.parse(Buffer.from(value, "base64url").toString())).toEqual({ length: 2, theta0: 1.2 });
    expect(decodeFigureParams(PENDULUM, value)).toEqual({ theta0: 1.2, length: 2 });
    expect(withFigureParams("https://physics.it.com/embed/figure/X", { theta0: 1 })).toBe(
      `https://physics.it.com/embed/figure/X?p=${encodeFigureParams({ theta0: 1 })}`,
    );
    expect(withFigureParams("https://physics.it.com/embed/figure/X", {})).toBe("https://physics.it.com/embed/figure/X");
  });

  it.each([
    ["nothing", undefined],
    ["an empty value", ""],
    ["a list of values", ["a", "b"]],
    ["characters outside base64url", "<script>alert(1)</script>"],
    ["plain JSON", '{"theta0":1}'],
    ["bytes that are not JSON", b64("not json")],
    ["bytes that are not UTF-8", "_w"],
    ["a JSON string", b64('"theta0"')],
    ["a JSON list", b64([1])],
    ["a value out of range", b64({ theta0: 99 })],
    ["an unknown name", b64({ theta0: 1, onLoad: "x" })],
    ["a string where a number goes", b64({ theta0: "1" })],
    ["an object where a number goes", b64({ theta0: { $gt: 0 } })],
    ["a prototype key", b64('{"__proto__":{"theta0":1}}')],
    ["an empty object", b64({})],
    ["a value that is too long", b64({ theta0: 1 }) + "A".repeat(FIGURE_PARAMS_MAX_LENGTH)],
  ])("reads %s as no settings", (_name, value) => {
    expect(decodeFigureParams(PENDULUM, value)).toBeNull();
  });

  it("is ignored for a scene that takes no settings", () => {
    expect(decodeFigureParams("ActionReactionScene", b64({ theta0: 1 }))).toBeNull();
    expect(decodeFigureParams("NoSuchScene", b64({ theta0: 1 }))).toBeNull();
  });
});

describe("a figure's card with settings", () => {
  const pendulum = getFigure("figures/DampedPendulumScene")!;

  it("carries them in the address, in both languages", () => {
    const en = figureCard(pendulum, "en", { theta0: 1.2 });
    const p = encodeFigureParams({ theta0: 1.2 });
    expect(en.embedUrl).toBe(`https://physics.it.com/embed/figure/DampedPendulumScene?p=${p}`);
    expect(en.applied).toEqual({ theta0: 1.2 });
    expect(figureCard(pendulum, "he", { theta0: 1.2 }).embedUrl).toBe(
      `https://physics.it.com/he/embed/figure/DampedPendulumScene?p=${p}`,
    );
    expect(figureCard(pendulum).applied).toBeNull();
    expect(figureCard(pendulum, "en", {}).embedUrl).not.toContain("?");
  });

  it("puts nothing on the address of a figure that takes none", () => {
    const card = figureCard(getFigure("play/black-hole")!, "en", { speed: 2 });
    expect(card.embedUrl).toBe("https://physics.it.com/embed/play/black-hole");
    expect(card.applied).toBeNull();
    expect(card.params).toEqual([]);
  });

  it("lists the settings in the Markdown, so they can be discovered", () => {
    const text = figureMarkdown(figureCard(pendulum, "en", { length: 2 }));
    expect(text).toContain("Settings that can be chosen with `params`:");
    expect(text).toContain("- length: number from 0.1 to 5, Pendulum length (m)");
    expect(text).toContain("Shown with: length = 2");
    expect(figureMarkdown(figureCard(pendulum, "he"), "he")).toContain("הגדרות שאפשר לבחור");
    expect(figureMarkdown(figureCard(getFigure("play/black-hole")!))).not.toContain("params");
  });
});
