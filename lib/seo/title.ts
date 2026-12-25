import { SITE } from "@/lib/seo/config";

export const MAX_TITLE_LENGTH = 60;
const SUFFIX = SITE.name;

interface TitleEntry {
  title: string;
  meta?: { seoTitle?: unknown };
}

interface BranchLike {
  title: string;
}

/** Written in capitals however the rest of the title is cased. */
const ACRONYMS = new Set([
  "AC", "DC", "RC", "RL", "LC", "RLC", "EM", "EMF", "QED", "CMB", "FLRW",
  "GPS", "LIGO", "EPR", "WKB", "PV",
  // Field symbols: "E and B", "the D field", "the H field".
  "B", "D", "E", "H",
]);

const SMALL_WORDS = new Set([
  "a", "an", "the", "of", "and", "to", "in", "on", "for", "at", "by", "with",
  "as", "vs", "from", "over",
]);

/** One hyphen-free piece of a word: "AMPÈRE'S" → "Ampère's", "EMF" → "EMF". */
function casePiece(piece: string): string {
  if (ACRONYMS.has(piece)) return piece;
  const lower = piece.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function toTitleCase(s: string): string {
  // Source titles like "THE SIMPLE PENDULUM" → "The Simple Pendulum". A title
  // that already has lower-case letters was cased by hand and is left alone.
  if (s !== s.toUpperCase()) return s;
  let startsPhrase = true;
  return s
    .split(" ")
    .map((word) => {
      const first = startsPhrase;
      // The word after a dash or colon starts a new phrase.
      startsPhrase = word === "—" || word === "–" || word.endsWith(":");
      const lower = word.toLowerCase();
      if (!first && SMALL_WORDS.has(lower)) return lower;
      // Only the first letter of each hyphenated part is raised, so nothing
      // after an apostrophe or an accented letter is ("COULOMB'S", "AMPÈRE'S").
      return word.split(/([-–])/).map(casePiece).join("");
    })
    .join(" ");
}

export function buildTitle(entry: TitleEntry, branch: BranchLike | null): string {
  const override = entry.meta?.seoTitle;
  if (typeof override === "string" && override.trim().length > 0) {
    return override;
  }
  const topic = toTitleCase(entry.title);
  const branchTitle = branch ? toTitleCase(branch.title) : null;

  if (branchTitle) {
    const full = `${topic} — ${branchTitle} — ${SUFFIX}`;
    if (full.length <= MAX_TITLE_LENGTH) return full;
  }

  const noBranch = `${topic} — ${SUFFIX}`;
  if (noBranch.length <= MAX_TITLE_LENGTH) return noBranch;

  return topic;
}

/**
 * Title of a dictionary term that has neither a full article nor a
 * hand-written search title. "Term — Physics.explained" says nothing about
 * what the page is; people search "what is X" and "X definition".
 */
export function buildTermTitle(term: string, locale: string): string {
  const name = term.charAt(0).toUpperCase() + term.slice(1);
  const patterns =
    locale === "he"
      ? [`${name}: הגדרה ומשמעות בפיזיקה`, `${name}: הגדרה בפיזיקה`]
      : [`${name}: Definition and Meaning in Physics`, `${name}: Physics Definition`];
  return patterns.find((t) => t.length <= MAX_TITLE_LENGTH) ?? name;
}

/** First pattern that fits the title limit, else the bare name. */
function firstThatFits(name: string, patterns: readonly string[]): string {
  return patterns.find((t) => t.length <= MAX_TITLE_LENGTH) ?? name;
}

/** Title of an equation page: people search "<name> formula" and "<name> equation". */
export function buildEquationTitle(name: string, locale: string): string {
  // "Coulomb's Law", "Wave Equation" and "Larmor Formula" already say what they are.
  const named = /\b(formula|equation|law|theorem|principle|relation|rule)s?\b/i.test(name);
  if (locale === "he") {
    return firstThatFits(name, [`${name}: הנוסחה, המשמעות ומתי להשתמש בה`, `${name}: הנוסחה והמשמעות`]);
  }
  return firstThatFits(
    name,
    named
      ? [`${name}: Meaning, Derivation and When to Use It`, `${name}: Meaning and When to Use It`, `${name} Explained`]
      : [`${name} Formula: Meaning and When to Use It`, `${name} Formula Explained`, `${name} Formula`],
  );
}

/** Title of a physicist's page: the name, the years, and what the page holds. */
export function buildPhysicistTitle(name: string, born: string, died: string, locale: string): string {
  // A living physicist has "—" or nothing for the year of death.
  const alive = !died || died === "—";
  const years = !born
    ? ""
    : alive
      ? ` (${locale === "he" ? "נולד ב־" : "born "}${born})`
      : ` (${born}–${died})`;
  const tail = locale === "he" ? "חיים, עבודה ותגליות" : "Life, Work and Discoveries";
  return firstThatFits(name, [`${name}${years}: ${tail}`, `${name}: ${tail}`, `${name}${years}`]);
}

/** Title of a branch page. */
export function buildBranchTitle(name: string, locale: string): string {
  if (locale === "he") return firstThatFits(name, [`${name} — ${SUFFIX}`]);
  return firstThatFits(name, [`${name}: Lessons, Simulations and Problems`, `${name} — ${SUFFIX}`]);
}
