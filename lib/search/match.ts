/**
 * Matching and ranking for the search dialog. Pure functions over plain data,
 * so the dialog and the tests run exactly the same code.
 *
 * A query is split into words; every word has to be found somewhere in an
 * entry (title, subtitle or keywords). Case and diacritics are ignored.
 * Where a word is found decides the rank:
 *
 *   start of the title  >  start of a word in the title  >  inside the title
 *   >  subtitle or keywords
 */

export type SearchCategory = "topic" | "branch" | "module" | "physicist" | "dictionary";

/** The fixed order of categories, used to break ties between groups. */
export const SEARCH_CATEGORIES: readonly SearchCategory[] = [
  "topic",
  "branch",
  "module",
  "physicist",
  "dictionary",
];

export interface SearchEntry {
  /** Unique across the index. */
  id: string;
  category: SearchCategory;
  title: string;
  /** Shown under the title and searched at a lower rank. */
  subtitle: string;
  /** The subtitle as a trail (branch, module), when it is one. */
  crumbs?: readonly string[];
  /** Searched like the subtitle, never shown (e.g. the English title). */
  keywords?: string;
  /** Where the entry leads, or null when there is nothing to open yet. */
  href: string | null;
  /** Reading time, for topics. */
  minutes?: number;
}

/** Half-open range of UTF-16 offsets into an entry's title. */
export type HighlightRange = readonly [start: number, end: number];

export interface SearchHit {
  entry: SearchEntry;
  score: number;
  /** The matched parts of the title: sorted, not overlapping. */
  ranges: readonly HighlightRange[];
}

export interface SearchGroup {
  category: SearchCategory;
  /** Best first, at most `limit` of them. */
  hits: SearchHit[];
  /** How many entries of the category matched, including those cut off. */
  total: number;
}

export interface SearchResults {
  /** The requested categories that have matches, most relevant group first. */
  groups: SearchGroup[];
  /** Matches per category, for every category whatever the filter. */
  counts: Record<SearchCategory, number>;
  /** Sum of `counts`. */
  total: number;
}

export interface SearchOptions {
  /** Only return groups for these categories. Counts still cover all. */
  categories?: readonly SearchCategory[];
  /** Most hits per group. */
  limit?: number;
}

export const DEFAULT_LIMIT = 6;

export const SCORE = {
  titlePrefix: 100,
  titleWord: 60,
  titleInside: 30,
  extraWord: 12,
  extraInside: 6,
  /** The whole query is the whole title. */
  exactTitle: 200,
  /** The whole query, in order, opens the title. */
  phrasePrefix: 50,
} as const;

const MARKS = /\p{M}/gu;
const WORD_CHAR = /[\p{L}\p{N}]/u;
const NOT_WORD = /[^\p{L}\p{N}]+/u;

function foldChar(ch: string): string {
  return ch.toLowerCase().normalize("NFD").replace(MARKS, "");
}

/** Lower-case, with accents and other combining marks removed. */
export function fold(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(MARKS, "");
}

/** The distinct words of a query, folded. Punctuation separates words. */
export function tokenize(query: string): string[] {
  return [...new Set(fold(query).split(NOT_WORD).filter(Boolean))];
}

interface Folded {
  text: string;
  /** For each folded character, where its source character starts and ends. */
  starts: number[];
  ends: number[];
}

/**
 * Fold `text`, remembering where each folded character came from, so a match
 * found in the folded text can be highlighted in the original.
 */
function foldWithMap(text: string): Folded {
  let out = "";
  const starts: number[] = [];
  const ends: number[] = [];
  let offset = 0;
  for (const ch of text) {
    const next = offset + ch.length;
    const folded = foldChar(ch);
    if (folded === "") {
      // A combining mark belongs to the character before it.
      if (ends.length > 0) ends[ends.length - 1] = next;
    } else {
      for (let i = 0; i < folded.length; i++) {
        starts.push(offset);
        ends.push(next);
      }
      out += folded;
    }
    offset = next;
  }
  return { text: out, starts, ends };
}

export interface PreparedEntry {
  entry: SearchEntry;
  /** Position in the index, the last tie-breaker. */
  order: number;
  title: Folded;
  /** The title's words joined by single spaces, for whole-phrase checks. */
  titlePhrase: string;
  /** Subtitle and keywords, folded. */
  extra: string;
}

/** Fold every entry once, so each keystroke only compares strings. */
export function prepareEntries(entries: readonly SearchEntry[]): PreparedEntry[] {
  return entries.map((entry, order) => {
    const title = foldWithMap(entry.title);
    return {
      entry,
      order,
      title,
      titlePhrase: title.text.split(NOT_WORD).filter(Boolean).join(" "),
      extra: fold(`${entry.subtitle} ${entry.keywords ?? ""}`),
    };
  });
}

const isWordStart = (text: string, at: number) =>
  at === 0 || !WORD_CHAR.test(text[at - 1]);

/** The first place `token` starts a word in `text`, else the first place at all. */
function locate(text: string, token: string): { at: number; wordStart: boolean } | null {
  const first = text.indexOf(token);
  if (first === -1) return null;
  for (let at = first; at !== -1; at = text.indexOf(token, at + 1)) {
    if (isWordStart(text, at)) return { at, wordStart: true };
  }
  return { at: first, wordStart: false };
}

function mergeRanges(ranges: HighlightRange[]): HighlightRange[] {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged: [number, number][] = [];
  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }
  return merged;
}

/** Score one entry against the query's words, or null if a word is missing. */
export function matchEntry(
  prepared: PreparedEntry,
  tokens: readonly string[],
): SearchHit | null {
  if (tokens.length === 0) return null;
  const { title, extra } = prepared;
  let score = 0;
  const ranges: HighlightRange[] = [];

  for (const token of tokens) {
    const inTitle = locate(title.text, token);
    if (inTitle) {
      score +=
        inTitle.at === 0
          ? SCORE.titlePrefix
          : inTitle.wordStart
            ? SCORE.titleWord
            : SCORE.titleInside;
      ranges.push([
        title.starts[inTitle.at],
        title.ends[inTitle.at + token.length - 1],
      ]);
      continue;
    }
    const inExtra = locate(extra, token);
    if (!inExtra) return null;
    score += inExtra.wordStart ? SCORE.extraWord : SCORE.extraInside;
  }

  const phrase = tokens.join(" ");
  if (prepared.titlePhrase === phrase) score += SCORE.exactTitle;
  else if (prepared.titlePhrase.startsWith(phrase)) score += SCORE.phrasePrefix;

  return { entry: prepared.entry, score, ranges: mergeRanges(ranges) };
}

/**
 * Search the index. Within a group, entries that can be opened come before
 * those that cannot, then by score, then shorter titles, then index order.
 */
export function search(
  index: readonly PreparedEntry[],
  query: string,
  { categories = SEARCH_CATEGORIES, limit = DEFAULT_LIMIT }: SearchOptions = {},
): SearchResults {
  const counts: Record<SearchCategory, number> = {
    topic: 0,
    branch: 0,
    module: 0,
    physicist: 0,
    dictionary: 0,
  };
  const tokens = tokenize(query);
  if (tokens.length === 0) return { groups: [], counts, total: 0 };

  const byCategory = new Map<SearchCategory, { hit: SearchHit; order: number }[]>();
  let total = 0;
  for (const prepared of index) {
    const hit = matchEntry(prepared, tokens);
    if (!hit) continue;
    const category = prepared.entry.category;
    counts[category]++;
    total++;
    if (!categories.includes(category)) continue;
    const list = byCategory.get(category);
    if (list) list.push({ hit, order: prepared.order });
    else byCategory.set(category, [{ hit, order: prepared.order }]);
  }

  const groups: SearchGroup[] = [];
  for (const category of SEARCH_CATEGORIES) {
    const list = byCategory.get(category);
    if (!list) continue;
    list.sort(
      (a, b) =>
        Number(b.hit.entry.href !== null) - Number(a.hit.entry.href !== null) ||
        b.hit.score - a.hit.score ||
        a.hit.entry.title.length - b.hit.entry.title.length ||
        a.order - b.order,
    );
    groups.push({
      category,
      hits: list.slice(0, Math.max(limit, 0)).map((item) => item.hit),
      total: list.length,
    });
  }

  // Most relevant group first. The sort is stable, so equal groups keep the
  // fixed category order.
  const best = (group: SearchGroup) =>
    group.hits.reduce((max, hit) => Math.max(max, hit.score), 0);
  groups.sort((a, b) => best(b) - best(a));

  return { groups, counts, total };
}

export interface TextSegment {
  text: string;
  match: boolean;
}

/** Cut `text` into matched and unmatched runs, for rendering a highlight. */
export function splitHighlight(
  text: string,
  ranges: readonly HighlightRange[],
): TextSegment[] {
  const segments: TextSegment[] = [];
  let cursor = 0;
  for (const [start, end] of ranges) {
    if (start > cursor) segments.push({ text: text.slice(cursor, start), match: false });
    if (end > start) segments.push({ text: text.slice(start, end), match: true });
    cursor = end;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), match: false });
  return segments;
}
