import { el, link } from "./dom";

// The tool's text when there is no view to draw: an error, or a host that
// drops `_meta`. The text is Markdown the server wrote; the few marks it uses
// are drawn as elements. Nothing is inserted as markup, and only web
// addresses become links.

const INLINE = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>)]+[^\s<>).,;:!?])|\*\*([^*]+)\*\*|`([^`]+)`|\$([^$\n]+)\$/g;

function inline(parent: HTMLElement, text: string): void {
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    parent.append(text.slice(last, match.index));
    const [whole, label, href, address, bold, code, tex] = match;
    if (href) parent.append(link(label, href));
    else if (address) parent.append(link(address.replace(/^https?:\/\//, ""), address));
    else if (bold) parent.append(el("strong", "", bold));
    else {
      const node = el("code", "", code ?? tex);
      node.dir = "ltr";
      parent.append(node);
    }
    last = match.index + whole.length;
  }
  parent.append(text.slice(last));
}

export function renderFallback(markdown: string): HTMLElement {
  const card = el("article", "card fallback");
  card.dir = "auto";
  let list: HTMLElement | null = null;
  let math: string[] | null = null;
  let words: string[] = [];
  const flush = () => {
    if (words.length === 0) return;
    const p = el("p");
    words.forEach((line, i) => {
      if (i > 0) p.append(el("br"));
      inline(p, line);
    });
    card.append(p);
    words = [];
  };
  for (const raw of markdown.split("\n")) {
    const line = raw.trim();
    if (line === "$$") {
      if (math) {
        const pre = el("pre", "formula-text", math.join("\n"));
        pre.dir = "ltr";
        card.append(pre);
        math = null;
      } else {
        flush();
        math = [];
      }
      list = null;
      continue;
    }
    if (math) {
      math.push(line);
      continue;
    }
    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    const item = /^(?:[-*]|\d+\.)\s+(.+)$/.exec(line);
    if (item) {
      flush();
      if (!list) card.append((list = el("ul", "plain")));
      const li = el("li");
      inline(li, item[1]);
      list.append(li);
      continue;
    }
    list = null;
    if (heading) {
      flush();
      const node = el(heading[1].length === 1 ? "h1" : "h2", heading[1].length === 1 ? "title" : "label");
      inline(node, heading[2]);
      card.append(node);
    } else if (!line || line === "---") flush();
    else words.push(line);
  }
  if (math) words.push(...math);
  flush();
  return card;
}
