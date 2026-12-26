import katex from "katex";

/**
 * LaTeX as the HTML KaTeX draws, for a widget to insert as is. The widgets
 * carry KaTeX's stylesheet but not the library, so the maths is set here.
 */
export function texHtml(tex: string, display = false): string {
  return katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: "ignore" });
}
