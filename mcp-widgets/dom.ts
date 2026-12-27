// Small DOM helpers. Text goes in as text; only KaTeX HTML made by the server
// (see lib/mcp/math-html.ts) is inserted as markup, through `html()`.

import type { RichRuns } from "@/lib/mcp/widgets/views";

type Child = Node | string | null | undefined | false;

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  for (const child of children) if (child) node.append(child);
  return node;
}

/** Server-rendered maths. Kept left-to-right inside a right-to-left card. */
export function html(className: string, markup: string): HTMLElement {
  const node = el("span", className);
  node.dir = "ltr";
  node.innerHTML = markup;
  return node;
}

export function link(text: string, url: string, className = "link"): HTMLAnchorElement {
  const a = el("a", className, text);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

const SVG = "http://www.w3.org/2000/svg";

export function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  text?: string,
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, String(value));
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Words with maths among them, as the server cut them (lib/mcp/math-html.ts). */
export function rich(tag: "p" | "span", className: string, runs: RichRuns): HTMLElement {
  return el(tag, className, ...runs.map((run) => ("math" in run ? html("math", run.math) : run.text)));
}

/**
 * A button that copies `value`. A sandboxed frame may be refused the
 * clipboard; then the text appears, selected, for the reader to copy.
 */
export function copyButton(value: string, labels: Record<string, string>, label: string, signal?: AbortSignal): HTMLElement {
  const box = el("span", "copy");
  const button = el("button", "ghost", label);
  button.type = "button";
  const status = el("span", "sr-only");
  status.setAttribute("role", "status");
  let timer: ReturnType<typeof setTimeout> | undefined;
  signal?.addEventListener("abort", () => clearTimeout(timer), { once: true });
  const byHand = () => {
    if (signal?.aborted || box.querySelector("input")) return;
    const field = el("input", "copy-field");
    field.readOnly = true;
    field.value = value;
    field.dir = "auto";
    field.setAttribute("aria-label", labels.copyFailed);
    box.append(field);
    status.textContent = labels.copyFailed;
    field.focus();
    field.select();
  };
  button.addEventListener("click", () => {
    if (!navigator.clipboard?.writeText) return byHand();
    navigator.clipboard.writeText(value).then(() => {
      if (signal?.aborted) return;
      button.textContent = labels.copied;
      status.textContent = labels.copied;
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = label;
        status.textContent = "";
      }, 1500);
    }, byHand);
  });
  box.append(button, status);
  return box;
}
