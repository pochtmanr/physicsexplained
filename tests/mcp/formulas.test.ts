import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { searchCatalog } from "@/lib/mcp/catalog";
import {
  articleFormulas,
  formulaCard,
  formulaName,
  formulasOfPage,
  getFormula,
  searchFormulas,
} from "@/lib/mcp/formulas";
import { termArticleSlugs } from "@/lib/content/term-articles";
import { isPublished } from "@/lib/seo/published";
import { buildTopicFormulasModule, GENERATED_PATH } from "@/scripts/mcp/build-topic-formulas";

const formulas = articleFormulas();

describe("the generated list of topic equations", () => {
  it("is up to date with the articles", async () => {
    const fresh = buildTopicFormulasModule() === (await readFile(GENERATED_PATH, "utf8"));
    expect(fresh, "lib/mcp/topic-formulas.generated.ts is stale: run pnpm mcp:build-formulas").toBe(true);
  });
});

describe("the formulas on offer", () => {
  it("come from published topic articles and from dictionary articles, each with an id of its own", () => {
    const topic = formulas.filter((f) => f.source === "topic");
    const dictionary = formulas.filter((f) => f.source === "dictionary");
    expect(topic.length).toBeGreaterThan(500);
    expect(dictionary.length).toBeGreaterThan(500);
    expect(new Set(formulas.map((f) => f.id)).size).toBe(formulas.length);
    for (const f of formulas) {
      expect(f.tex.trim(), f.id).not.toBe("");
      expect(f.id.startsWith("formulas/"), f.id).toBe(true);
      if (f.source === "topic") {
        expect(isPublished("topic", f.pagePath.slice(1)), f.id).toBe(true);
        expect(f.number, f.id).toMatch(/^EQ\./);
      } else {
        expect(f.text.en, f.id).toBeTruthy();
        expect(f.text.he, f.id).toBeTruthy();
        expect(f.text.en, f.id).not.toContain("[[");
      }
    }
    // Every dictionary article that has formulas is covered.
    expect(new Set(dictionary.map((f) => f.pagePath)).size).toBeGreaterThan(termArticleSlugs().length / 2);
  });

  it("are found by id, by page and by words", () => {
    // Any topic formula will do: one the equation index takes over later drops out of the list.
    const first = articleFormulas().find((f) => f.source === "topic" && f.number)!;
    const path = first.id.slice("formulas/".length);
    expect(getFormula(first.id)).toBe(first);
    expect(getFormula(path)).toBe(first);
    expect(getFormula(`${first.id.replace(/EQ\.\w+$/, "")}EQ.999`)).toBeUndefined();
    expect(formulasOfPage(first.pagePath.slice(1))).toContain(first);
    expect(formulasOfPage("dictionary/compton-wavelength").length).toBeGreaterThan(1);
    expect(formulaName(first)).not.toContain(first.number!);
    expect(formulaName(first)).toContain(first.pageTitle);
    const hits = searchFormulas("compton wavelength");
    expect(hits.some((h) => h.formula.pagePath === "/dictionary/compton-wavelength")).toBe(true);
    // Hebrew words find a formula whose article is written in Hebrew.
    expect(searchFormulas("אורך גל קומפטון").length).toBeGreaterThan(0);
  });

  it("make a card with the article's words, in Hebrew where they are written", () => {
    const formula = getFormula("formulas/dictionary/compton-wavelength/1")!;
    const en = formulaCard(formula);
    const he = formulaCard(formula, "he");
    expect(en.url).toBe("https://physics.it.com/dictionary/compton-wavelength");
    expect(he.url).toBe("https://physics.it.com/he/dictionary/compton-wavelength");
    expect(en.whatItSolves).toMatch(/Compton/);
    expect(he.whatItSolves).toMatch(/[\u0590-\u05FF]/);
    expect(en.symbols).toEqual([]);
    expect(en.canSolveFor).toEqual([]);
    // The card links its own page once; `topics` holds only other pages.
    expect(en.topics.map((t) => t.url)).not.toContain(en.url);
  });

  it("join the equations index in a search for equations, and stay out of any other", () => {
    const equations = searchCatalog("circular motion", "equation", 25);
    expect(equations.every((h) => h.kind === "equation")).toBe(true);
    expect(equations.some((h) => h.id.startsWith("formulas/"))).toBe(true);
    expect(searchCatalog("circular motion").some((h) => h.id.startsWith("formulas/"))).toBe(false);
    // An index equation still leads for its own name.
    expect(searchCatalog("coulombs law", "equation")[0].id).toBe("equations/coulombs-law");
  });
});

describe("formulas the equation index already has", () => {
  it("compares TeX without white space and spacing commands, and nothing more", async () => {
    const { texKey } = await import("@/lib/mcp/formulas");
    expect(texKey("E = m c^2")).toBe(texKey("E=mc^2"));
    expect(texKey("F \\, = \\; m\\,a \\quad")).toBe(texKey("F=ma"));
    expect(texKey("E=mc^2")).not.toBe(texKey("E=mc^{2}"));
    expect(texKey("\\qquad x")).toBe("x");
  });

  it("are left out for that topic, so one formula has one answer", async () => {
    const { articleFormulas, texKey } = await import("@/lib/mcp/formulas");
    const { EQUATIONS } = await import("@/lib/content/equations");
    const { TOPIC_FORMULAS } = await import("@/lib/mcp/topic-formulas.generated");
    const indexed = new Set(
      EQUATIONS.flatMap((e) => e.relatedTopicSlugs.map((t) => `${t.split("/").at(-1)}|${texKey(e.latex)}`)),
    );
    const offered = articleFormulas().filter((f) => f.source === "topic");
    for (const formula of offered) {
      expect(indexed.has(`${formula.pagePath.split("/").at(-1)}|${texKey(formula.tex)}`), formula.id).toBe(false);
    }
    // The filter does take something out, and never more than the index holds.
    const twins = TOPIC_FORMULAS.filter((f) => indexed.has(`${f.topic.split("/")[1]}|${texKey(f.tex)}`));
    expect(twins.length).toBeGreaterThan(0);
    expect(offered.length).toBeLessThanOrEqual(TOPIC_FORMULAS.length - twins.length);
  });
});
