// What a person types, turned into words the site's search can match. The
// search itself (lib/search/match.ts) wants every word found; a question
// ("How long does a pendulum take to swing?") or a Hebrew word with its
// prefix ("המטוטלת") would find nothing as written. Pure.

import { search, tokenize, type PreparedEntry, type SearchCategory, type SearchHit } from "@/lib/search/match";

/** Words that say what is wanted, not what about. Folded, in both languages. */
const STOP_WORDS: ReadonlySet<string> = new Set(
  (
    "a an the of in on at to for from by with and or is are was were be do does did can could would should will how what why when " +
    "where which who whom whose that this these those it its i me my we our you your about into as if then than there here " +
    "show give find tell explain describe please want need get make see look learn teach help some any much many long " +
    "best good take takes happen happens work works between vs versus using use formula formulas equation equations definition meaning " +
    "figure figures simulation simulations interactive article articles topic topics page physics example examples calculate compute s t " +
    "של את על עם אל או גם כי אם זה זו זאת הוא היא הם הן אני אנחנו מה מהו מהי מהם מי איך כיצד למה מדוע מתי איפה היכן כמה איזה איזו אילו " +
    "עובד עובדת עובדים קורה קורים יש אין לי לנו בין תראה תראי הראה הראו הצג הציגו תן תני תנו הסבר הסבירו להסביר למצוא מצא מצאו בבקשה רוצה צריך " +
    "נוסחה נוסחת הנוסחה משוואה משוואת המשוואה איור האיור הדמיה סימולציה מאמר נושא פיזיקה"
  ).split(" "),
);

const HEBREW = /[\u0590-\u05ff]/;
export const isHebrew = (text: string): boolean => HEBREW.test(text);

/** Other forms of a word to try, closest first: without a Hebrew prefix, without an English ending. */
function variants(token: string): string[] {
  const out = [token];
  if (isHebrew(token)) {
    for (let cut = 1; cut <= 2 && token.length - cut >= 3; cut++) {
      if (/^[ובלמשכה]+$/.test(token.slice(0, cut))) out.push(token.slice(cut));
    }
    for (const word of [...out]) if (word.length > 4 && /(?:ים|ות)$/.test(word)) out.push(word.slice(0, -2));
    return out;
  }
  if (token.length > 4) {
    if (/ies$/.test(token)) out.push(`${token.slice(0, -3)}y`);
    if (/(?:es|ed|ing)$/.test(token)) out.push(token.replace(/(?:es|ed|ing)$/, ""));
    if (/s$/.test(token) && !/ss$/.test(token)) out.push(token.slice(0, -1));
  }
  return out;
}

const holds = (entry: PreparedEntry, token: string) => entry.title.text.includes(token) || entry.extra.includes(token);

/** The words of a query that carry its subject, each in a form the index knows where there is one. */
export function subjectWords(index: readonly PreparedEntry[], query: string): string[] {
  const all = tokenize(query);
  const subject = all.filter((token) => !STOP_WORDS.has(token));
  return (subject.length > 0 ? subject : all).map(
    (token) => variants(token).find((form) => form.length > 1 && index.some((entry) => holds(entry, form))) ?? token,
  );
}

/** Entries that contain every subject word. The words as typed are tried first. */
export function findEntries(
  index: readonly PreparedEntry[],
  query: string,
  options: { categories: readonly SearchCategory[]; limit: number },
): SearchHit[] {
  const asTyped = search(index, query, options).groups.flatMap((group) => group.hits);
  if (asTyped.length > 0) return asTyped;
  return search(index, subjectWords(index, query).join(" "), options).groups.flatMap((group) => group.hits);
}

/** One letter wrong, missing, added or swapped with its neighbour. */
export function nearlySame(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return (
    x.slice(1) === y.slice(1) ||
    x.slice(1) === y ||
    x === y.slice(1) ||
    (x.length > 1 && x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2))
  );
}

/**
 * The closest entries when none holds every word: those whose title has one
 * of the longer subject words, spelled as typed or a letter off. The rarer
 * the word, the more it counts. These are guesses and are to be called so.
 */
export function nearEntries(index: readonly PreparedEntry[], query: string, limit: number): PreparedEntry[] {
  const words = subjectWords(index, query).filter((word) => word.length >= (isHebrew(word) ? 3 : 4));
  if (words.length === 0) return [];
  const titles = index.map((entry) => entry.title.text.split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  const scores = new Map<PreparedEntry, number>();
  for (const word of words) {
    const exact = titles.map((title) => title.some((t) => t.startsWith(word)));
    const known = exact.some(Boolean);
    const hits = known ? exact : titles.map((title) => word.length >= 5 && title.some((t) => nearlySame(t, word)));
    const count = hits.filter(Boolean).length;
    if (count === 0) continue;
    index.forEach((entry, i) => {
      if (hits[i]) scores.set(entry, (scores.get(entry) ?? 0) + 1 / Math.log2(2 + count));
    });
  }
  // Between equally close names, the article is the better start.
  for (const [entry, score] of scores) if (entry.entry.id.startsWith("topic:")) scores.set(entry, score * 1.15);
  return [...scores]
    .sort(([a, x], [b, y]) => y - x || a.title.text.length - b.title.text.length || a.order - b.order)
    .slice(0, limit)
    .map(([entry]) => entry);
}

