/**
 * Figure captions are written as one string: a figure number, a title and
 * often several sentences explaining the figure. The article shows only the
 * number and title; the full view shows all of it. This takes the string
 * apart.
 */

export interface FigureCaption {
  /** Figure number, e.g. "FIG.16c". Empty when the caption has none. */
  tag: string;
  /** Short title, with its first letter capitalised. */
  title: string;
  /** What the title leaves out. Empty when the title says it all. */
  text: string;
}

const TAG = /^((?:FIG\.|איור\s)\S+)\s*[—–-]\s*/u;

/** The longest first sentence that still works as a title. */
const TITLE_MAX = 72;
/** A title cut shorter than this would say nothing ("Left", "E"). */
const TITLE_MIN = 16;

function capitalise(text: string): string {
  // "v(t)" or "f(v)" at the start is a symbol, not a word.
  return /^\p{Ll}{2}/u.test(text) || /^a\s/.test(text)
    ? text[0].toUpperCase() + text.slice(1)
    : text;
}

export function splitCaption(caption: string): FigureCaption {
  // A few captions were stored with the escape written out.
  const full = caption
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
    .trim();
  const match = TAG.exec(full);
  const tag = match?.[1] ?? "";
  const body = match ? full.slice(match[0].length) : full;

  // A sentence ends at a full stop followed by a space, so "2.5", "FIG.16"
  // and "v.s" do not count; neither does an abbreviation before a small letter.
  const end = /[.!?]\s+(?=[^\p{Ll}\s])/u.exec(body);
  const first = (end ? body.slice(0, end.index) : body).replace(/\.$/, "");
  const rest = end ? body.slice(end.index + end[0].length) : "";
  if (first.length <= TITLE_MAX) {
    return { tag, title: capitalise(first), text: rest };
  }

  // The first sentence is too long for a title: stop at its first pause
  // outside brackets, and let the text carry on from there.
  let depth = 0;
  for (let i = 0; i < first.length; i++) {
    if ("([{".includes(first[i])) depth++;
    else if (")]}".includes(first[i])) depth--;
    else if (depth === 0 && i >= TITLE_MIN && i <= TITLE_MAX && /^(?:[,;:]| [—–])\s/u.test(first.slice(i))) {
      const text = body.slice(i).replace(/^[\s,;:—–]+/, "");
      return { tag, title: capitalise(first.slice(0, i)), text: capitalise(text) };
    }
  }
  return { tag, title: capitalise(first), text: rest };
}
