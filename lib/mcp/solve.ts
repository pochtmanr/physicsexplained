// Evaluating an indexed equation for given values: the working behind the
// MCP server's `solve_equation`. Pure, so the tests run it as is.

import { compile, parse, type MathNode } from "mathjs";
import { EQUATION_EXPRS, EQUATION_RELATIONS, type EquationRelation } from "@/lib/content/equation-exprs";
import { EQUATIONS } from "@/lib/content/equations";
import type { Equation, EquationSymbol } from "@/lib/content/types";
import { ellipticK } from "@/lib/math/elliptic";
import { checkSafeExpr, type SafeExprOptions } from "@/lib/math/safe-expr";

/**
 * Functions the stored solver expressions may call beyond plain arithmetic.
 * They exist for the solver only: the expressions are the site's own, checked
 * by tests. Plot expressions and student answers come from outside and are
 * checked without these, so they cannot name them.
 *
 * `ellipk(k)`: the complete elliptic integral of the first kind at modulus k.
 */
export const SOLVER_FUNCTIONS: Readonly<Record<string, (x: number) => number>> = { ellipk: ellipticK };
export const SOLVER_SAFE_OPTIONS: SafeExprOptions = { extraFunctions: Object.keys(SOLVER_FUNCTIONS) };

export function getEquation(slug: string): Equation | undefined {
  return EQUATIONS.find((e) => e.slug === slug);
}

/**
 * The relations an equation can be evaluated by: the listed ones of an entry
 * that states several, the one relation of an ordinary entry, none otherwise.
 */
export function equationRelations(slug: string): readonly EquationRelation[] {
  const several = EQUATION_RELATIONS[slug];
  if (several) return several;
  const one = EQUATION_EXPRS[slug];
  return one ? [{ exprs: one }] : [];
}

/** A relation with one of the two roots its unknown has. */
interface RootedRelation extends EquationRelation {
  root?: boolean;
}

/** The entry stores one root of a quadratic in time, "(-v0 + sqrt(…))/a"; the solver looks at both. */
function withOtherRoot(relation: EquationRelation, target: string): RootedRelation[] {
  const expr = relation.exprs[target];
  if (!expr.startsWith("(-v0 + sqrt(")) return [relation];
  return [
    { ...relation, root: true },
    { ...relation, root: true, exprs: { ...relation.exprs, [target]: expr.replace("+ sqrt(", "- sqrt(") } },
  ];
}

/** A relation as the result states it: its first expression, "U = q*V". */
export function relationStatement(relation: EquationRelation): string {
  const [key, expr] = Object.entries(relation.exprs)[0];
  return `${key} = ${expr}`;
}

/** The symbol keys `solve_equation` can give for an equation; empty when it cannot be solved here. */
export function solvableKeys(slug: string): string[] {
  return [...new Set(equationRelations(slug).flatMap((r) => Object.keys(r.exprs)))];
}

/**
 * A constant's value, read from the LaTeX the page shows:
 * "9.80665", "299\,792\,458", "8.9875518\times 10^{9}".
 */
export function symbolDefault(symbol: EquationSymbol): number | undefined {
  if (!symbol.value) return undefined;
  const text = symbol.value.replace(/\\,|\s/g, "");
  const match = /^(-?[\d.]+)(?:\\times10\^\{(-?\d+)\})?$/.exec(text);
  if (!match) return undefined;
  const value = Number(match[1]) * 10 ** Number(match[2] ?? 0);
  return Number.isFinite(value) ? value : undefined;
}

/** The variables an expression reads, leaving out the names of the functions it calls. */
export function exprSymbols(expr: string): string[] {
  const names = new Set<string>();
  parse(expr).traverse((node: MathNode, path: string, parent: MathNode) => {
    if (node.type !== "SymbolNode") return;
    if (parent?.type === "FunctionNode" && path === "fn") return;
    const name = (node as unknown as { name: string }).name;
    if (name !== "pi") names.add(name);
  });
  return [...names];
}

export interface SolveInput {
  key: string;
  tex: string;
  value: number;
  unit: string;
  /** "given" by the caller, or the page's "default" value of a constant. */
  from: "given" | "default";
}

export type SolveResult =
  | {
      ok: true;
      slug: string;
      solvedFor: string;
      tex: string;
      value: number;
      unit: string;
      /** The expression evaluated, in mathjs syntax. */
      expression: string;
      inputs: SolveInput[];
      /** The relation the expression rearranges, as the entry states it: "U = q*V". */
      relation: string;
      /** Its name, where the equation states several relations and names them. */
      relationLabel?: string;
      /**
       * Other relations of the same equation that the same values also give
       * the unknown by, with what each gives: the second root of a quadratic,
       * or a check that over-complete values agree with each other.
       */
      alternatives: SolveAlternative[];
    }
  | { ok: false; reason: string };

export interface SolveAlternative {
  relation: string;
  relationLabel?: string;
  expression: string;
  value: number;
  /** The second root of the relation used, not another relation. */
  otherRoot?: boolean;
}

/** A number as people write it: six significant figures, powers of ten past 1e5 and below 1e-3. */
export function formatNumber(value: number): string {
  if (value === 0) return "0";
  const abs = Math.abs(value);
  const text = abs >= 1e5 || abs < 1e-3 ? value.toExponential(5) : value.toPrecision(6);
  const [mantissa, exponent] = text.split("e");
  const trimmed = mantissa.includes(".") ? mantissa.replace(/\.?0+$/, "") : mantissa;
  return exponent ? `${trimmed}e${Number(exponent)}` : trimmed;
}

const NO_REAL_VALUE = (target: string) =>
  `No real value of ${target} for these inputs (a square root of a negative number, an inverse sine outside ±1 or a division by zero). Check the values and their units.`;

const TOO_LARGE = (target: string) =>
  `No finite value of ${target} for these inputs: a division by zero, or a result too large to give as a number (beyond about 1.8e308). Check the values and their units.`;

const UNITS_NOTE = "Values are in the units shown: SI, with angles in radians unless a unit says degrees.";

/**
 * Evaluate equation `slug` for the symbol `solveFor` (the formula's own
 * subject when left out). `values` are in the SI units the symbols declare.
 * A symbol the page gives a value for (g, c, ε₀) falls back to that value.
 *
 * An equation that states several relations is never chained: the relation
 * used is the first one, in the order the entry lists them, that contains
 * `solveFor`, has every other symbol given or defaulted, and yields a real
 * number. `solveFor` is then required. Other relations that also qualify are
 * evaluated and reported as `alternatives`.
 */
export function solveEquation(
  slug: string,
  solveFor: string | undefined,
  values: Readonly<Record<string, number>>,
): SolveResult {
  const equation = getEquation(slug);
  if (!equation) return { ok: false, reason: `No equation "${slug}" in the index.` };
  const relations = equationRelations(slug);
  const symbols = equation.symbols ?? [];
  if (relations.length === 0) {
    return {
      ok: false,
      reason: `"${slug}" cannot be evaluated here (it is a vector statement, an integral, an inequality or several relations at once). Its formula is ${equation.latex}`,
    };
  }
  const several = relations.length > 1;
  const keys = solvableKeys(slug);
  if (several && solveFor === undefined) {
    return {
      ok: false,
      reason: `"${slug}" states ${relations.length} relations (${relations.map(relationStatement).join("; ")}). Say which symbol to find with solve_for: ${keys.join(", ")}.`,
    };
  }
  const target = solveFor ?? keys[0];
  const candidates = relations.filter((r) => Object.hasOwn(r.exprs, target)).flatMap((r) => withOtherRoot(r, target));
  if (candidates.length === 0) {
    return {
      ok: false,
      reason: `"${slug}" can be solved for: ${keys.join(", ")}. "${target}" is not one of them.`,
    };
  }

  const byKey = new Map(symbols.map((s) => [s.key, s]));
  const unknown = Object.keys(values).filter((key) => !byKey.has(key));
  if (unknown.length > 0) {
    return {
      ok: false,
      reason: `Unknown symbol${unknown.length > 1 ? "s" : ""} ${unknown.join(", ")}. This equation's symbols are: ${symbols
        .map((s) => `${s.key} (${s.unit})`)
        .join(", ")}.`,
    };
  }
  const known = (key: string): number | undefined => {
    const symbol = byKey.get(key);
    return values[key] ?? (symbol ? symbolDefault(symbol) : undefined);
  };

  const cold = symbols.find((s) => s.unit === "K" && (values[s.key] ?? 0) < 0);
  if (cold) return { ok: false, reason: `${cold.key} = ${values[cold.key]} K is below absolute zero. Give temperatures in kelvin.` };

  // What each candidate relation needs, and what of it is not known.
  const plans: { relation: RootedRelation; expression: string; inputs: SolveInput[]; missing: string[] }[] = [];
  for (const relation of candidates) {
    const expression = relation.exprs[target];
    const safe = checkSafeExpr(parse(expression), SOLVER_SAFE_OPTIONS);
    if (!safe.ok) return { ok: false, reason: `The stored expression is not allowed: ${safe.reason}.` };
    const inputs: SolveInput[] = [];
    const missing: string[] = [];
    for (const key of exprSymbols(expression)) {
      const symbol = byKey.get(key);
      if (!symbol) return { ok: false, reason: `The stored expression names "${key}", which is not a symbol of this equation.` };
      const value = known(key);
      if (value === undefined) missing.push(key);
      else inputs.push({ key, tex: symbol.tex, value, unit: symbol.unit, from: values[key] === undefined ? "default" : "given" });
    }
    plans.push({ relation, expression, inputs, missing });
  }

  const withUnit = (key: string) => `${key} (${byKey.get(key)?.unit ?? ""})`;
  const ready = plans.filter((p) => p.missing.length === 0);
  if (ready.length === 0) {
    if (!several) {
      return { ok: false, reason: `To find ${target}, give: ${plans[0].missing.map(withUnit).join(", ")}. ${UNITS_NOTE}` };
    }
    // Relations are not chained, but a missing symbol that another relation
    // gives from what is already known is pointed out, as a first step.
    const firstSteps = new Set<string>();
    for (const key of new Set(plans.flatMap((p) => p.missing))) {
      const reachable = relations.some((r) => {
        const expr = r.exprs[key];
        return expr !== undefined && exprSymbols(expr).every((name) => name !== target && known(name) !== undefined);
      });
      if (reachable) firstSteps.add(key);
    }
    const options = plans
      .map((p, i) => `(${i + 1}) ${target} = ${p.expression} needs ${p.missing.map(withUnit).join(", ")}`)
      .join("; ");
    const hint =
      firstSteps.size > 0
        ? ` With the values given, ${[...firstSteps].join(", ")} can be found first (solve_for "${[...firstSteps][0]}") and passed back in.`
        : "";
    return {
      ok: false,
      reason: `To find ${target}, complete one of these relations: ${options}.${hint} ${UNITS_NOTE}`,
    };
  }

  const answers: { plan: (typeof plans)[number]; value: number }[] = [];
  let overflowed = false;
  for (const plan of ready) {
    let value: unknown;
    try {
      value = compile(plan.expression).evaluate({
        ...SOLVER_FUNCTIONS,
        ...Object.fromEntries(plan.inputs.map((i) => [i.key, i.value])),
      });
    } catch (err) {
      if (!several) return { ok: false, reason: `Could not evaluate: ${(err as Error).message}` };
      continue;
    }
    if (typeof value === "number" && Number.isFinite(value)) answers.push({ plan, value });
    else if (value === Infinity || value === -Infinity) overflowed = true;
  }
  if (answers.length === 0) return { ok: false, reason: overflowed ? TOO_LARGE(target) : NO_REAL_VALUE(target) };

  const symbol = byKey.get(target);
  // Of the two roots of one relation for a time, the first one from now on is the one meant.
  const first = answers[0].plan.relation;
  if (symbol?.unit === "s" && first.root) {
    const roots = answers.filter(({ plan }) => plan.relation.root && relationStatement(plan.relation) === relationStatement(first));
    const next = roots.filter(({ value }) => value >= 0).sort((a, b) => a.value - b.value)[0];
    if (next) answers.unshift(...answers.splice(answers.indexOf(next), 1));
  }
  const [used, ...others] = answers;
  return {
    ok: true,
    slug,
    solvedFor: target,
    tex: symbol?.tex ?? target,
    value: used.value,
    unit: symbol?.unit ?? "",
    expression: used.plan.expression,
    inputs: used.plan.inputs,
    relation: relationStatement(used.plan.relation),
    ...(used.plan.relation.label ? { relationLabel: used.plan.relation.label } : {}),
    // The same expression under another relation says nothing new.
    alternatives: others
      .filter((o) => o.plan.expression !== used.plan.expression)
      .map((o) => ({
        relation: relationStatement(o.plan.relation),
        ...(o.plan.relation.label ? { relationLabel: o.plan.relation.label } : {}),
        expression: o.plan.expression,
        value: o.value,
        ...(o.plan.relation.root && used.plan.relation.root && relationStatement(o.plan.relation) === relationStatement(used.plan.relation) ? { otherRoot: true } : {}),
      })),
  };
}
