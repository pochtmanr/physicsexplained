// Finds an equation of the index by the formula itself ("F = ma", "E=mc^2")
// or by a common name the index words differently. Pure.

import { EQUATIONS } from "@/lib/content/equations";
import { equationRelations, relationStatement } from "./solve";

/** What people call an equation when its page is called something else. */
const COMMON_NAMES: Readonly<Record<string, string>> = {
  "gravitational force": "newtons-law-of-gravitation",
  "force of gravity": "newtons-law-of-gravitation",
  "law of gravity": "newtons-law-of-gravitation",
  "law of gravitation": "newtons-law-of-gravitation",
  "mass energy equivalence": "rest-energy",
  "einstein's equation": "rest-energy",
  "כוח הכבידה": "newtons-law-of-gravitation",
  "חוק הכבידה": "newtons-law-of-gravitation",
};

/** A formula with what does not change it taken out: spaces, spacing and font commands, braces, products. */
function squash(formula: string): string {
  return formula
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/½/g, "1/2")
    .replace(/\\(?:mathbf|mathrm|vec|text|boldsymbol|left|right|lvert|rvert|Bigl|Bigr)(?![a-zA-Z])/g, "")
    .replace(/\\(?:sum|cdot|times|quad|qquad)(?![a-zA-Z])/g, "")
    .replace(/\\[tdc]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2")
    .replace(/\\[,;:! ]/g, "")
    .replace(/[\s{}()*·×⋅$|]/g, "")
    .replace(/\\([a-zA-Z]+)/g, "$1")
    .replace(/_0(?==)/g, "");
}

/** The two sides in a fixed order of factors, so "V = RI" is "V = IR". */
function key(formula: string): string {
  const [left, right, ...more] = squash(formula).split("=");
  if (!left || !right || more.length > 0) return squash(formula);
  const sorted = /^[a-zA-Z]+$/.test(right) ? [...right].sort().join("") : right;
  return `${left}=${sorted}`;
}

let bySpelling: Map<string, string> | undefined;

export const looksLikeFormula = (input: string): boolean => /[^=<>]=[^=]/.test(input);

/** The slug of the equation a formula or a common name stands for. */
export function equationByFormula(input: string): string | null {
  const words = input.trim().toLowerCase().replace(/[-\s]+/g, " ").replace(/^the /, "");
  if (Object.hasOwn(COMMON_NAMES, words)) return COMMON_NAMES[words];
  if (!looksLikeFormula(input)) return null;
  if (!bySpelling) {
    bySpelling = new Map();
    for (const { slug, latex } of EQUATIONS) {
      const spellings = [latex, ...equationRelations(slug).map(relationStatement)];
      // The first entry that states a formula keeps it.
      for (const s of spellings) if (!bySpelling.has(key(s))) bySpelling.set(key(s), slug);
    }
  }
  return bySpelling.get(key(input)) ?? null;
}
