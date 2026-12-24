/**
 * Splits a text run of an answer into blocks both clients can draw.
 *
 * The tutor is asked for plain paragraphs with $…$ and $$…$$ (see "Text and
 * formulas" in prompts.ts). This also reads what a model writes when it slips:
 * \(…\), \[…\], **bold**, # headings and list lines. It is not a markdown
 * parser on purpose: a lone `*` is multiplication and `_` is a subscript, so
 * both stay as typed.
 *
 * The iOS app has the same rules in ios/PhysicsPackages/Sources/PXAsk/AskProse.swift.
 * tests/ask/fixtures/ask-prose.json is copied there and checked by both: change
 * the three together.
 */
export type ProseRun =
  | { kind: "text"; value: string }
  | { kind: "strong"; value: string }
  | { kind: "math"; value: string };

export type ProseBlock =
  | { kind: "paragraph"; runs: ProseRun[] }
  | { kind: "heading"; runs: ProseRun[] }
  | { kind: "item"; marker: string; runs: ProseRun[] }
  | { kind: "display"; tex: string };

type Segment = { kind: "text" | "math" | "display"; value: string };

// Display first, so `$$x$$` is never read as inline. Inline stays on one line,
// and a closing `$` followed by a digit is a second price ("$5 and $6").
const MATH_RE =
  /(?<!\\)\$\$([\s\S]+?)\$\$|(?<!\\)\\\[([\s\S]+?)\\\]|(?<!\\)\\\(([^\n]+?)\\\)|(?<![\\$])\$((?:\\[^\n]|[^$\\\n])+?)\$(?!\d)/g;

const FENCE_TAIL_RE = /(?:^|\n)[ \t]*:{1,2}$|:::(?:[a-z]*|(?:scene|plot|cite)\{[^}]*(?:\}(?:\s|\\n)*:{0,2})?)$/;

/**
 * @param live true while this run is still being written. The unfinished tail
 *   (a formula or a figure fence that has not closed) is held back, so raw
 *   source never flashes on screen.
 */
export function parseProse(input: string, live = false): ProseBlock[] {
  return groupSegments(splitMath(live ? holdBackFence(input) : input, live), live);
}

function holdBackFence(input: string): string {
  const m = FENCE_TAIL_RE.exec(input);
  return m ? input.slice(0, m.index) : input;
}

function splitMath(input: string, live: boolean): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  for (const m of input.matchAll(MATH_RE)) {
    const display = m[1] ?? m[2];
    const tex = (display ?? m[3] ?? m[4]).trim();
    if (!tex) continue; // `$$ $$`: nothing to typeset, stays in the text
    if (m.index > last) out.push({ kind: "text", value: input.slice(last, m.index) });
    out.push({ kind: display !== undefined ? "display" : "math", value: tex });
    last = m.index + m[0].length;
  }
  let tail = input.slice(last);
  if (live) tail = holdBackMath(tail);
  if (tail) out.push({ kind: "text", value: tail });
  return out;
}

/** Cuts the tail at a formula that has opened and not closed yet. */
function holdBackMath(tail: string): string {
  // A blank line inside means it was never a formula.
  const display = /(?<!\\)(?:\$\$|\\\[)(?!\s*\S[\s\S]*\n[ \t]*\n)[\s\S]*$/.exec(tail);
  if (display) return tail.slice(0, display.index);
  // An inline one lives on the last line. "$5 million" is a price.
  const inline = /(?<!\\)(?:\\\(|\$(?!\d[\d.,]*(?:\s+[A-Za-z]{2}|[.,]?\s*$)))[^\n]*$/.exec(tail);
  if (inline) return tail.slice(0, inline.index);
  return tail.replace(/\\$/, "");
}

const HEADING_RE = /^[ \t]{0,3}#{1,6}[ \t]+/;
const BULLET_RE = /^[ \t]*[-*•][ \t]+/;
const NUMBER_RE = /^[ \t]*(\d{1,2})[.)][ \t]+/;
const RULE_RE = /^[ \t]*(?:-{3,}|\*{3,}|_{3,})[ \t]*$/;

function groupSegments(segments: Segment[], live: boolean): ProseBlock[] {
  const out: ProseBlock[] = [];
  /** The paragraph or item that a following plain line continues. */
  let open: { runs: ProseRun[]; isItem: boolean } | null = null;
  let line: ProseRun[] = [];
  /** False for the rest of a line that a display formula has cut. */
  let fresh = true;

  const endLine = (isLast: boolean) => {
    const wasFresh = fresh;
    let runs = line;
    line = [];
    fresh = true;

    const only = runs.length === 1 && runs[0].kind === "text" ? runs[0].value : null;
    if (runs.length === 0 || (only !== null && !only.trim())) {
      open = null;
      return;
    }
    // The full stop left over after a display formula.
    if (!wasFresh && only !== null && /^[ \t]*[.,;:][ \t]*$/.test(only)) return;
    if (only !== null && RULE_RE.test(only)) {
      open = null;
      return;
    }
    // A marker whose line has not arrived yet.
    if (live && isLast && only !== null && /^[ \t]*(?:[-*•]|#{1,6}|\d{1,2}[.)]?)[ \t]*$/.test(only)) return;

    const head = runs[0].kind === "text" ? runs[0].value : "";
    const cut = (length: number) => {
      const rest = head.slice(length);
      runs = rest ? [{ kind: "text", value: rest }, ...runs.slice(1)] : runs.slice(1);
    };
    const finish = () => trimEnds(markStrong(runs, live && isLast));

    let m: RegExpExecArray | null;
    if (wasFresh && (m = HEADING_RE.exec(head))) {
      cut(m[0].length);
      const heading = finish().map((r): ProseRun => (r.kind === "strong" ? { kind: "text", value: r.value } : r));
      if (heading.length) out.push({ kind: "heading", runs: merge(heading) });
      open = null;
    } else if (wasFresh && ((m = NUMBER_RE.exec(head)) || (m = BULLET_RE.exec(head)))) {
      cut(m[0].length);
      const item = finish();
      if (!item.length) return;
      out.push({ kind: "item", marker: m[1] ? `${m[1]}.` : "•", runs: item });
      open = { runs: item, isItem: true };
    } else {
      const plain = finish();
      if (!plain.length) return;
      if (open && (!open.isItem || /^[ \t]/.test(head))) {
        open.runs.push({ kind: "text", value: open.isItem ? " " : "\n" }, ...plain);
        open.runs.splice(0, open.runs.length, ...merge(open.runs));
      } else {
        out.push({ kind: "paragraph", runs: plain });
        open = { runs: plain, isItem: false };
      }
    }
  };

  for (const s of segments) {
    if (s.kind === "display") {
      endLine(false);
      out.push({ kind: "display", tex: s.value });
      open = null;
      fresh = false;
    } else if (s.kind === "math") {
      line.push({ kind: "math", value: s.value });
    } else {
      const lines = s.value.split("\n");
      lines.forEach((value, i) => {
        if (i > 0) endLine(false);
        if (value) line.push({ kind: "text", value });
      });
    }
  }
  endLine(true);
  return out;
}

const isWord = (c: string | undefined) => c !== undefined && /[\p{L}\p{N}]/u.test(c);
const isSpace = (c: string | undefined) => c === undefined || /\s/.test(c);

/**
 * `**…**` within one line, formulas inside it included. The stars only count
 * when they hug the words and stand clear of other letters and digits, so
 * `2**3` and `a ** b` stay as typed. `open` closes an unfinished one early.
 */
function markStrong(runs: ProseRun[], live: boolean): ProseRun[] {
  // Formulas as one placeholder each, so stars can pair across them.
  const maths = runs.filter((r) => r.kind === "math");
  const flat = runs.map((r) => (r.kind === "math" ? "\uFFFC" : r.value)).join("");
  const out: ProseRun[] = [];
  let next = 0;
  const push = (value: string, strong: boolean) => {
    for (const piece of value.split(/(\uFFFC)/)) {
      if (!piece) continue;
      if (piece === "\uFFFC") out.push(maths[next++] ?? { kind: "text", value: piece });
      else out.push({ kind: strong ? "strong" : "text", value: piece.replace(/\\\$/g, "$") });
    }
  };

  let pos = 0;
  while (pos < flat.length) {
    const start = findStars(flat, pos, (b, a) => !isWord(b) && !isSpace(a));
    if (start < 0) break;
    const end = findStars(flat, start + 3, (b, a) => !isSpace(b) && !isWord(a));
    if (end < 0) {
      if (!live) break;
      push(flat.slice(pos, start), false);
      push(flat.slice(start + 2).replace(/\*$/, ""), true);
      pos = flat.length;
      break;
    }
    push(flat.slice(pos, start), false);
    push(flat.slice(start + 2, end), true);
    pos = end + 2;
  }
  let rest = flat.slice(pos);
  if (live) rest = rest.replace(/(^|\s)\*{1,2}$/, "$1");
  push(rest, false);
  return merge(out);
}

function findStars(s: string, from: number, ok: (before: string | undefined, after: string | undefined) => boolean): number {
  for (let i = s.indexOf("**", from); i >= 0; i = s.indexOf("**", i + 1)) {
    if (s[i - 1] !== "*" && s[i + 2] !== "*" && ok(s[i - 1], s[i + 2])) return i;
  }
  return -1;
}

function merge(runs: ProseRun[]): ProseRun[] {
  const out: ProseRun[] = [];
  for (const r of runs) {
    const prev = out[out.length - 1];
    if (prev && prev.kind === r.kind && r.kind !== "math") prev.value += r.value;
    else out.push({ ...r });
  }
  return out;
}

/** Drops the white space at both ends of a line. */
function trimEnds(runs: ProseRun[]): ProseRun[] {
  const out = runs.map((r) => ({ ...r }));
  if (out[0] && out[0].kind !== "math") out[0].value = out[0].value.trimStart();
  const last = out[out.length - 1];
  if (last && last.kind !== "math") last.value = last.value.trimEnd();
  return out.filter((r) => r.value);
}
