import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import type { Block } from "@/lib/content/blocks";
import { blocksToMarkdown } from "@/lib/content/markdown";
import { findConstants } from "@/lib/mcp/constants";
import { equationByFormula } from "@/lib/mcp/formula-lookup";
import { formulaCard, formulaName, getFormula } from "@/lib/mcp/formulas";
import { equationMarkdown } from "@/lib/mcp/equation-card";
import { sampleFunctions } from "@/lib/mcp/plot";
import { standaloneBlocks } from "@/lib/mcp/references";
import { resultNote } from "@/lib/mcp/result-notes";
import { solveEquation } from "@/lib/mcp/solve";
import { termName } from "@/lib/mcp/titles";
import { TOPIC_FORMULAS } from "@/lib/mcp/topic-formulas.generated";
import { keyPoint } from "@/lib/present/outline";

const solved = (...args: Parameters<typeof solveEquation>) => {
  const r = solveEquation(...args);
  if (!r.ok) throw new Error(r.reason);
  return r;
};

describe("a time from a quadratic", () => {
  it("is the one still to come, with the other root beside it", () => {
    const thrown = solved("kinematic-equations", "t", { x: 0, x0: 10, v0: 5, a: -9.80665 });
    expect(thrown.value).toBeCloseTo(2.0263, 3);
    expect(thrown.alternatives.find((a) => a.otherRoot)?.value).toBeCloseTo(-1.00652, 4);
    expect(solved("position-time-relation", "t", { d: -10, v0: 5, a: -9.80665 }).value).toBeCloseTo(2.0263, 3);
  });
  it("is the first crossing when both are to come", () => {
    const up = solved("kinematic-equations", "t", { x: 10, x0: 0, v0: 20, a: -9.80665 });
    expect(up.value).toBeCloseTo(0.5833, 3);
    expect(up.alternatives.find((a) => a.otherRoot)?.value).toBeCloseTo(3.4956, 3);
  });
  it("has one root for a plain start from rest", () => {
    expect(solved("position-time-relation", "t", { d: 10, v0: 0, a: 9.80665 }).value).toBeCloseTo(1.42807, 4);
  });
});

describe("values that make no sense", () => {
  it("are refused or remarked on", () => {
    expect(solveEquation("ideal-gas-law", "P", { n: 1, T: -10, V: 1 })).toMatchObject({ ok: false });
    expect(solveEquation("ohms-law", "constructor", { I: 1, R: 1 })).toMatchObject({ ok: false, reason: expect.stringContaining("is not one of them") });
    expect(resultNote("carnot-efficiency", { T_c: 600, T_h: 300 }, "en")).toContain("hotter");
    expect(resultNote("carnot-efficiency", { T_c: 300, T_h: 600 }, "en")).toBeNull();
    expect(resultNote("bohr-energy-levels", { n: 1.5 }, "he")).toMatch(/[\u0590-\u05ff]/);
  });
});

describe("an equation asked for by its formula", () => {
  it.each([
    ["F = ma", "newtons-second-law"],
    ["F=ma", "newtons-second-law"],
    ["V = IR", "ohms-law"],
    ["V=RI", "ohms-law"],
    ["E = mc^2", "rest-energy"],
    ["E = mc²", "rest-energy"],
    ["PV = nRT", "ideal-gas-law"],
    ["W = mg", "weight-equation"],
    ["KE = 1/2 mv^2", "kinetic-energy"],
    ["gravitational force", "newtons-law-of-gravitation"],
  ])("%s", (input, slug) => expect(equationByFormula(input)).toBe(slug));
  it("is not guessed at", () => {
    expect(equationByFormula("Q = zzz^7")).toBeNull();
    expect(equationByFormula("constructor")).toBeNull();
  });
});

describe("graphs", () => {
  const one = (expr: string, domain: [number, number]) => {
    const r = sampleFunctions({ curves: [{ expr }], variable: "x", domain });
    if (!r.ok) throw new Error(r.reason);
    return { summary: r.summary[0], points: r.series[0].points };
  };
  it("say where a curve runs off to infinity, and claim no extreme there", () => {
    const odd = one("1/x", [-1, 1]).summary;
    expect(odd).toMatchObject({ min: null, max: null, discontinuous: true });
    for (const [expr, at] of [["1/x^2", 0], ["1/(x-0.3)^2", 0.3]] as const) {
      const { summary, points } = one(expr, [-1, 1]);
      expect(summary.max, expr).toBeNull();
      expect(summary.divergesAt.up, expr).toBeCloseTo(at, 1);
      expect(Math.max(...points.map(([, y]) => y ?? 0)), expr).toBeLessThan(1e6);
    }
    expect(one("log(x)", [0, 1]).summary.divergesAt.down).not.toBeNull();
  });
  it("leave ordinary peaks, edges and steep curves alone", () => {
    for (const [expr, domain] of [["sin(x)", [0, 7]], ["exp(x)", [0, 20]], ["1/(x^2+0.0001)", [-1, 1]], ["sqrt(x)", [-1, 1]], ["exp(-x^2*1000)", [-1, 1]], ["exp(-x^2*1000000)", [-1, 1]], ["1/(x^2+0.000001)", [-1, 1]], ["x^3", [-2, 2]], ["abs(x)", [-1, 1]]] as const) {
      const { summary } = one(expr, [...domain] as [number, number]);
      expect(summary.divergesAt, expr).toEqual({ up: null, down: null });
      expect(summary.max, expr).not.toBeNull();
    }
  });
  it("count every zero, and a flat stretch once", () => {
    expect(one("sin(x)", [0.1, 100]).summary).toMatchObject({ zeroCount: 31 });
    expect(one("floor(x)", [0, 2]).summary.zeroCount).toBe(1);
  });
});

describe("text", () => {
  const opts = { baseUrl: "https://physics.it.com" };
  it("prints an equation that has only words as words", () => {
    expect(blocksToMarkdown([{ type: "equation", tex: "", prose: "F = GMm/r²" } as Block], opts)).toBe("F = GMm/r²");
  });
  it("turns a link written as code into a link, and drops a link to no page", () => {
    const block = (inlines: unknown[]): Block[] => [{ type: "paragraph", inlines } as Block];
    const print = (inlines: unknown[]) => blocksToMarkdown(standaloneBlocks(block(inlines), null, "en"), opts);
    expect(print([{ kind: "code", text: '<PhysicistLink slug="richard-feynman" />' }])).toBe("[Richard Feynman](https://physics.it.com/physicists/richard-feynman)");
    expect(print([{ kind: "term", slug: "no-such-term", text: "" }])).toBe("no such term");
  });
  it("has no escape codes left in the formulas", () => {
    expect(TOPIC_FORMULAS.filter((f) => /u[0-9a-f]{4}|textbackslash/i.test(f.tex)).map((f) => `${f.topic} ${f.id}`)).toEqual([]);
  });
  it("gives a key point that says something", () => {
    const point = keyPoint("He did it. In 1905 he published four papers, and one of them changed how time itself is understood.");
    expect(point).toContain("1905");
    expect(keyPoint("Short.")).toBe("Short.");
    expect(keyPoint("")).toBe("");
  });
  it("names terms properly", () => {
    expect(termName("ohms-law-term")).toBe("Ohm's Law");
    expect(termName("entropy-of-mixing")).toBe("Entropy of Mixing");
    expect(termName("ampere-unit")).toBe("Ampere");
  });
});

describe("Hebrew", () => {
  it("titles a formula with the page's Hebrew name and Hebrew headings", () => {
    const formula = getFormula("formulas/quantum/the-bohr-atom/EQ.01") ?? getFormula("formulas/dictionary/time-dilation/1")!;
    expect(formulaName(formula, "he")).not.toMatch(/The Bohr Atom|Time Dilation/);
    expect(equationMarkdown(formulaCard(formula, "he"))).toContain("מקור: ");
  });
  it("finds constants by symbol and by Hebrew name", () => {
    for (const [name, id] of [["ε₀", "vacuum-permittivity"], ["ħ", "reduced-planck-constant"], ["מסת האלקטרון", "electron-mass"]]) {
      expect(findConstants(name).map((k) => k.id)).toEqual([id]);
    }
  });
});
