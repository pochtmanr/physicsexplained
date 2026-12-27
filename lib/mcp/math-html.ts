import katex from "katex";

/**
 * LaTeX as the HTML KaTeX draws, for a widget to insert as is. The widgets
 * carry KaTeX's stylesheet but not the library, so the maths is set here.
 */
export function texHtml(tex: string, display = false): string {
  return katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: "ignore" });
}

/** A run of text: words, or maths already set as HTML. */
export type RichText = ({ text: string } | { math: string })[];

/**
 * Words with `$…$` maths in them, cut into runs a widget can show without a
 * maths library. A dollar sign with no partner stays a dollar sign.
 */
export function richText(value: string): RichText {
  const runs: RichText = [];
  let last = 0;
  for (const match of value.matchAll(/\$([^$\n]+)\$/g)) {
    if (match.index > last) runs.push({ text: value.slice(last, match.index) });
    runs.push({ math: texHtml(match[1]) });
    last = match.index + match[0].length;
  }
  if (last < value.length) runs.push({ text: value.slice(last) });
  return runs;
}
