import { compile, parse } from "mathjs";
import { describe, expect, it } from "vitest";
import { EQUATION_EXPRS, EQUATION_RELATIONS } from "@/lib/content/equation-exprs";
import { checkSafeExpr } from "@/lib/math/safe-expr";
import { exprSymbols, getEquation, SOLVER_FUNCTIONS, SOLVER_SAFE_OPTIONS } from "@/lib/mcp/solve";

// A small seeded generator, so a failure repeats.
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return 0.2 + (state / 4294967296) * 1.0;
  };
}

const evaluate = (expr: string, scope: Record<string, number>): number => {
  const value = compile(expr).evaluate({ ...SOLVER_FUNCTIONS, ...scope });
  return typeof value === "number" ? value : NaN;
};

type Exprs = Readonly<Record<string, string>>;

/** One relation: names only the symbols in `keys`, in allowed syntax. `name` goes in the failure text. */
function expectOwnSymbols(name: string, keys: ReadonlySet<string>, exprs: Exprs): void {
  expect(Object.keys(exprs).length, `${name}: no expressions`).toBeGreaterThan(0);
  for (const [target, expr] of Object.entries(exprs)) {
    expect(keys.has(target), `${name}: "${target}" is not a symbol`).toBe(true);
    expect(checkSafeExpr(parse(expr), SOLVER_SAFE_OPTIONS)).toEqual({ ok: true });
    for (const symbol of exprSymbols(expr)) {
      expect(keys.has(symbol), `${name}: "${symbol}" in "${expr}" is not a symbol`).toBe(true);
    }
    expect(exprSymbols(expr)).not.toContain(target);
  }
}

// Every rearrangement must agree with the formula itself: put its answer
// back into the formula and the formula's own value must come out again.
// (Comparing with the value drawn would fail where a rearrangement picks
// one of two valid answers, e.g. the low launch angle for a given range.)
function expectRoundTrip(name: string, seed: number, exprs: Exprs): void {
  const [[primaryKey, primary], ...forms] = Object.entries(exprs);
  const next = random(seed);
  let checked = 0;
  for (let attempt = 0; attempt < 400 && checked < 5; attempt++) {
    const scope: Record<string, number> = {};
    for (const symbol of exprSymbols(primary)) scope[symbol] = next();
    const value = evaluate(primary, scope);
    if (!Number.isFinite(value) || value === 0) continue;
    const full = { ...scope, [primaryKey]: value };
    const answers = forms.map(([key, expr]) => [key, evaluate(expr, full)] as const);
    if (answers.some(([, answer]) => !Number.isFinite(answer))) continue;
    for (const [key, answer] of answers) {
      const back = evaluate(primary, { ...full, [key]: answer });
      expect(Math.abs(back - value) / Math.abs(value), `${name} solved for ${key}`).toBeLessThan(1e-6);
    }
    checked++;
  }
  expect(checked, `${name}: no usable sample values`).toBe(5);
}

const symbolKeys = (slug: string): Set<string> => {
  const equation = getEquation(slug);
  expect(equation, `no equation "${slug}"`).toBeDefined();
  return new Set((equation?.symbols ?? []).map((s) => s.key));
};

describe("EQUATION_EXPRS", () => {
  const entries = Object.entries(EQUATION_EXPRS);

  it("covers a useful share of the index", () => {
    // 517 on 2026-12-26. Just under the count, so a table that loses entries fails.
    expect(entries.length).toBeGreaterThanOrEqual(510);
  });

  it.each(entries)("%s: names only the equation's own symbols, in allowed syntax", (slug, exprs) => {
    expectOwnSymbols(slug, symbolKeys(slug), exprs);
  });

  it.each(entries)("%s: every rearrangement agrees with the formula", (slug, exprs) => {
    expectRoundTrip(slug, slug.length * 7919 + 17, exprs);
  });
});

describe("EQUATION_RELATIONS", () => {
  const entries = Object.entries(EQUATION_RELATIONS);
  // One case per relation, so every relation of every entry is checked and named when it fails.
  const relations = entries.flatMap(([slug, list]) =>
    list.map((relation, index) => [`${slug} #${index + 1}`, slug, index, relation.exprs] as const),
  );

  it("has entries", () => {
    // 62 on 2026-12-26.
    expect(entries.length).toBeGreaterThanOrEqual(60);
  });

  it.each(entries)("%s: several relations, told apart, and not also in EQUATION_EXPRS", (slug, list) => {
    expect(list.length, `${slug}: one relation belongs in EQUATION_EXPRS`).toBeGreaterThan(1);
    expect(Object.hasOwn(EQUATION_EXPRS, slug), `${slug} is in both tables`).toBe(false);
    const statements = list.map((r) => Object.entries(r.exprs)[0]?.join(" = "));
    expect(new Set(statements).size, `${slug}: two relations with the same formula`).toBe(list.length);
    const labels = list.map((r) => r.label).filter(Boolean);
    expect(new Set(labels).size, `${slug}: a label is used twice`).toBe(labels.length);
  });

  it.each(relations)("%s: names only the equation's own symbols, in allowed syntax", (name, slug, _index, exprs) => {
    expectOwnSymbols(name, symbolKeys(slug), exprs);
  });

  it.each(relations)("%s: every rearrangement agrees with the formula", (name, slug, index, exprs) => {
    expectRoundTrip(name, slug.length * 7919 + 17 + index * 104729, exprs);
  });
});

// The checks above are only worth something if they fail on bad data.
describe("the checks themselves", () => {
  const keys = new Set(["a", "b", "c"]);

  it("fail on a target or a variable that is not a symbol of the equation", () => {
    expect(() => expectOwnSymbols("x", keys, { a: "b*c" })).not.toThrow();
    expect(() => expectOwnSymbols("x", keys, { d: "b*c" })).toThrow(/"d" is not a symbol/);
    expect(() => expectOwnSymbols("x", keys, { a: "b*q" })).toThrow(/"q" in "b\*q" is not a symbol/);
    expect(() => expectOwnSymbols("x", keys, { a: "a*b" })).toThrow();
    expect(() => expectOwnSymbols("x", keys, {})).toThrow(/no expressions/);
  });

  it("fail on a wrong rearrangement", () => {
    expect(() => expectRoundTrip("x", 1, { a: "b*c", b: "a/c", c: "a/b" })).not.toThrow();
    expect(() => expectRoundTrip("x", 1, { a: "b*c", b: "a*c" })).toThrow(/solved for b/);
  });
});
