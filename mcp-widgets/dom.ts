// Small DOM helpers. Text goes in as text; only KaTeX HTML made by the server
// (see lib/mcp/math-html.ts) is inserted as markup, through `html()`.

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
