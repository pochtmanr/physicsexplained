/**
 * A saved item is named by one string, `kind:id`, in the format the search
 * index already uses. This file only reads and writes that format; whether
 * the thing exists is checked on the server (lib/saved/validate.ts).
 *
 *   topic:{branch}/{topic}        dictionary:{slug}     physicist:{slug}
 *   equation:{slug}               problem:{id}          figure:{branch}/{topic}#{n}
 */
import { BRANCHES } from "@/lib/content/branches";
import { locales } from "@/i18n/config";

export const SAVED_KINDS = [
  "topic",
  "dictionary",
  "figure",
  "equation",
  "physicist",
  "problem",
] as const;

export type SavedKind = (typeof SAVED_KINDS)[number];

export interface ParsedKey {
  kind: SavedKind;
  id: string;
}

const SLUG = "[a-z0-9]+(?:-[a-z0-9]+)*";
const ID_SHAPE: Record<SavedKind, RegExp> = {
  topic: new RegExp(`^${SLUG}/${SLUG}$`),
  dictionary: new RegExp(`^${SLUG}$`),
  physicist: new RegExp(`^${SLUG}$`),
  equation: new RegExp(`^${SLUG}$`),
  problem: new RegExp(`^${SLUG}$`),
  figure: new RegExp(`^${SLUG}/${SLUG}#[0-9a-z]{1,8}$`),
};

export function parseKey(key: string): ParsedKey | null {
  const colon = key.indexOf(":");
  if (colon < 1) return null;
  const kind = key.slice(0, colon) as SavedKind;
  const id = key.slice(colon + 1);
  if (!SAVED_KINDS.includes(kind) || !ID_SHAPE[kind].test(id)) return null;
  return { kind, id };
}

export function makeKey(kind: SavedKind, id: string): string {
  return `${kind}:${id}`;
}

/** Path segments without the locale prefix or empty parts. */
function segments(pathname: string): string[] {
  const parts = pathname.split(/[?#]/)[0].split("/").filter(Boolean);
  if (parts.length > 0 && (locales as readonly string[]).includes(parts[0])) parts.shift();
  return parts;
}

function isBranch(slug: string): boolean {
  return BRANCHES.some((b) => b.slug === slug);
}

/** The key of the page at this path, or null when the page is not saveable. */
export function keyFromPathname(pathname: string): string | null {
  const s = segments(pathname);
  let key: string | null = null;
  if (s.length === 2 && s[0] === "dictionary") key = makeKey("dictionary", s[1]);
  else if (s.length === 2 && s[0] === "physicists") key = makeKey("physicist", s[1]);
  else if (s.length === 2 && s[0] === "equations") key = makeKey("equation", s[1]);
  else if (s.length === 4 && s[2] === "problems" && isBranch(s[0])) key = makeKey("problem", s[3]);
  else if (s.length === 2 && isBranch(s[0])) key = makeKey("topic", `${s[0]}/${s[1]}`);
  return key && parseKey(key) ? key : null;
}

/** "FIG.02" or "איור 02" → "02". The number is the same in every language. */
export function figureIdFromTag(tag: string): string | null {
  const match = /^(?:FIG\.|איור\s)([0-9]+[a-z]?)$/u.exec(tag.trim());
  return match ? match[1] : null;
}

/** Key of a figure on the topic page at `pathname`, from its caption tag. */
export function figureKey(pathname: string, tag: string): string | null {
  const page = keyFromPathname(pathname);
  const parsed = page ? parseKey(page) : null;
  const n = figureIdFromTag(tag);
  if (!parsed || parsed.kind !== "topic" || !n) return null;
  return makeKey("figure", `${parsed.id}#${n}`);
}

export function figureAnchor(figureId: string): string {
  return `fig-${figureId}`;
}

/**
 * Where a saved item lives, without the locale. Problems return null: their
 * path includes the topic, which only the problem registry knows.
 */
export function hrefForKey(key: string): string | null {
  const parsed = parseKey(key);
  if (!parsed) return null;
  switch (parsed.kind) {
    case "topic":
      return `/${parsed.id}`;
    case "dictionary":
      return `/dictionary/${parsed.id}`;
    case "physicist":
      return `/physicists/${parsed.id}`;
    case "equation":
      return `/equations/${parsed.id}`;
    case "figure": {
      const [topic, n] = parsed.id.split("#");
      return `/${topic}#${figureAnchor(n)}`;
    }
    case "problem":
      return null;
  }
}
