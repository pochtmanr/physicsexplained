// scripts/content/parse-mdx.ts
//
// Turns an article's MDX into the blocks stored in `content_entries`.
//
// Nothing may be lost on the way: anything this file does not know how to
// store throws, naming the node and its line. The only things left out are
// comments, imports and <TopicHeader> (read as metadata instead).
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkMath from "remark-math";
import { visit } from "unist-util-visit";
import JSON5 from "json5";
import { create, all } from "mathjs";
import type { Block, Inline, FigureContent, CalloutVariant } from "@/lib/content/blocks";

// Evaluator for simple arithmetic expressions used in JSX props
// (e.g. `theta0={(10 * Math.PI) / 180}`). mathjs has no access to the host
// environment's globals — safe for trusted content sources.
const mathEval = create(all, {});

function tryEvalNumber(raw: unknown): number | null {
  if (typeof raw !== "string") return null;
  // Translate `Math.PI` / `Math.E` into mathjs-native constants.
  const src = raw.replace(/\bMath\.PI\b/g, "pi").replace(/\bMath\.E\b/g, "e");
  try {
    const v = mathEval.evaluate(src);
    return typeof v === "number" && Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

function lineOf(node: any): string {
  return `line ${node?.position?.start?.line ?? "?"}`;
}

/** How a node is named in an error: its tag, or its Markdown type. */
function nameOf(node: any): string {
  return String(node.type).startsWith("mdxJsx") ? `<${node.name ?? ""}>` : String(node.type);
}

function unsupported(node: any, where: string): Error {
  return new Error(`unsupported ${nameOf(node)} ${where} at ${lineOf(node)}`);
}

/**
 * The text of a `{…}` expression: "" for a comment, the string for a quoted
 * literal such as `{" "}`, and null for anything that would need evaluating.
 */
function expressionText(node: any): string | null {
  const src = String(node.value ?? "").replace(/\/\*[\s\S]*?\*\//g, "").trim();
  if (src === "") return "";
  const literal = /^(["'`])((?:(?!\1)[^\\])*)\1$/.exec(src);
  return literal && !literal[2].includes("${") ? literal[2] : null;
}

// The attributes each tag can store. Another one may hold words for the
// reader (a `caption` on an equation did), so it is refused, not ignored.
const ATTRIBUTES: Record<string, readonly string[]> = {
  Section: ["index", "title", "className"],
  EquationBlock: ["id", "tex", "latex", "className"],
  SceneCard: ["caption", "className"],
  Callout: ["variant", "className"],
};

function checkAttributes(node: any): void {
  const known = ATTRIBUTES[node.name];
  if (!known) return;
  for (const attr of node.attributes ?? []) {
    if (!known.includes(attr.name)) {
      throw new Error(`unsupported attribute "${attr.name}" on ${nameOf(node)} at ${lineOf(node)}`);
    }
  }
}

/** Comments and blank text, which say nothing to a reader. */
function isBlank(node: any): boolean {
  if (node.type === "mdxTextExpression" || node.type === "mdxFlowExpression") {
    return expressionText(node) === "";
  }
  if (node.type === "text") return String(node.value).trim() === "";
  if (node.type === "paragraph") return (node.children as any[]).every(isBlank);
  return false;
}

export interface ParsedDoc {
  title: string;
  subtitle: string;
  eyebrow?: string;
  blocks: Block[];
  asideBlocks: Block[];
  aside?: unknown[];
}

export function parseMdx(source: string): ParsedDoc {
  const tree = unified()
    .use(remarkParse)
    .use(remarkMdx)
    .use(remarkMath)
    .parse(source);

  let title = "";
  let subtitle = "";
  let eyebrow: string | undefined;
  let aside: unknown[] | undefined;
  const asideBlocks: Block[] = [];

  // First pass: pull TopicHeader + TopicPageLayout props out as metadata.
  visit(tree, (node: any) => {
    if (node.type === "mdxJsxFlowElement" && node.name === "TopicHeader") {
      for (const attr of node.attributes ?? []) {
        const val = typeof attr.value === "string"
          ? attr.value
          : attr.value?.value;
        if (attr.name === "title")    title = String(val ?? "");
        if (attr.name === "subtitle") subtitle = String(val ?? "");
        if (attr.name === "eyebrow")  eyebrow  = String(val ?? "");
      }
    }
    if (node.type === "mdxJsxFlowElement" && node.name === "TopicPageLayout") {
      const extracted = extractAside(node);
      if (extracted) aside = extracted;
    }
  });

  // Second pass: convert top-level flow children into Blocks, skipping chrome.
  const blocks: Block[] = [];
  mapFlowChildren(tree.children as any[], blocks);

  const doc: ParsedDoc = { title, subtitle, eyebrow, blocks, asideBlocks };
  if (aside) doc.aside = aside;
  return doc;
}

function extractAside(node: any): unknown[] | undefined {
  for (const attr of node.attributes ?? []) {
    if (attr.name !== "aside") continue;
    const raw = typeof attr.value === "string" ? attr.value : attr.value?.value;
    if (typeof raw !== "string") return undefined;
    try {
      const parsed = JSON5.parse(raw);
      return Array.isArray(parsed) ? parsed : undefined;
    } catch {
      return undefined;
    }
  }
  return undefined;
}

// Descend into a list of flow children, flattening transparent wrappers
// (TopicPageLayout, bare <div>) into the caller's block list.
function mapFlowChildren(children: any[] | undefined, out: Block[]): void {
  for (const child of children ?? []) {
    const mapped = mapFlowNode(child);
    if (Array.isArray(mapped)) {
      out.push(...mapped);
    } else if (mapped) {
      out.push(mapped);
    }
  }
}

function mapFlowNode(node: any): Block | Block[] | null {
  // MDX comments and ESM imports at top level — skip.
  if (node.type === "mdxFlowExpression" && isBlank(node)) return null;
  if (node.type === "mdxjsEsm") return null;
  // Chrome tags — drop.
  if (node.type === "mdxJsxFlowElement") {
    if (node.name === "TopicHeader") return null;
    checkAttributes(node);
    // Transparent wrappers — flatten their children into the parent flow.
    if (node.name === "TopicPageLayout" || node.name === "div") {
      const inner: Block[] = [];
      mapFlowChildren(node.children, inner);
      return inner;
    }
    if (node.name === "Section") return mapSection(node);
    if (node.name === "EquationBlock") return mapEquationBlock(node);
    if (node.name === "SceneCard") return mapSceneCard(node);
    if (node.name === "Callout") return mapCallout(node);
    if (node.name === "table") return mapTable(node);
    throw unsupported(node, "block");
  }
  if (node.type === "paragraph") return { type: "paragraph", inlines: mapInlines(node.children) };
  if (node.type === "math")      return { type: "equation", tex: String(node.value ?? "") };
  if (node.type === "list")      return mapList(node);
  // There is no quote block (installed apps could not draw one), so a quote
  // becomes its paragraphs, with the author's own italics.
  if (node.type === "blockquote") {
    const inner: Block[] = [];
    mapFlowChildren(node.children, inner);
    return inner;
  }
  throw unsupported(node, "block");
}

/** A stored item is one run of text, so an item holding more is refused. */
function mapList(node: any): Block {
  if (node.ordered && (node.start ?? 1) !== 1) {
    throw new Error(`numbered list starts at ${node.start}, only 1 can be stored, at ${lineOf(node)}`);
  }
  const items = (node.children as any[]).map((item) => {
    const [only, ...rest] = (item.children as any[]).filter((c) => !isBlank(c));
    if (only?.type !== "paragraph" || rest.length > 0) {
      throw new Error(`list item must be a single paragraph, at ${lineOf(item)}`);
    }
    return mapInlines(only.children);
  });
  return { type: "list", ordered: Boolean(node.ordered), items };
}

function mapSection(node: any): Block {
  const index = Number(getAttr(node, "index") ?? 0);
  const title = String(getAttr(node, "title") ?? "");
  const children: Block[] = [];
  mapFlowChildren(node.children, children);
  return { type: "section", index, title, children };
}

function mapEquationBlock(node: any): Block[] {
  const id = getAttr(node, "id") as string | undefined;
  const children = ((node.children ?? []) as any[]).filter((c) => !isBlank(c));
  // 1) Prefer explicit attribute: `<EquationBlock tex="..." />` or `latex="..."`.
  const attrTex =
    (getAttr(node, "tex") as string | undefined) ??
    (getAttr(node, "latex") as string | undefined);
  let tex = typeof attrTex === "string" ? attrTex : "";
  let rest = children;
  // 2) Else the first formula among the children. Accept block `math` OR
  //    `inlineMath` (the most common shape in production MDX, where authors
  //    write `$$ ... $$` indented inside the JSX tag and remark-math parses
  //    it as inline math wrapped in a paragraph).
  if (!tex) {
    const isMath = (n: any) => n.type === "math" || n.type === "inlineMath";
    const at = children.findIndex((c) => isMath(c) || (c.type === "paragraph" && c.children.some(isMath)));
    if (at >= 0) {
      const holder = children[at];
      const formula = isMath(holder) ? holder : holder.children.find(isMath);
      tex = String(formula.value ?? "");
      const beside = holder === formula
        ? []
        : [{ ...holder, children: holder.children.filter((c: any) => c !== formula) }];
      rest = [...children.slice(0, at), ...beside, ...children.slice(at + 1)].filter((c) => !isBlank(c));
    }
  }
  // 3) No formula anywhere: the text itself is the equation.
  if (!tex) {
    const block: Block = { type: "equation", id, tex };
    const prose = children.map(collectText).join("").trim();
    if (prose) block.prose = prose;
    return [block];
  }
  // Words beside the formula are its caption: they follow it as text.
  const caption: Block[] = [];
  mapFlowChildren(rest, caption);
  return [{ type: "equation", id, tex }, ...caption];
}

function mapSceneCard(node: any): Block {
  const caption = getAttr(node, "caption") as string | undefined;
  let content: FigureContent | null = null;
  for (const child of node.children ?? []) {
    if (isBlank(child)) continue;
    if (child.type !== "mdxJsxFlowElement" || content) throw unsupported(child, "in <SceneCard>");
    if (child.name === "img") {
      content = {
        kind: "image",
        src: String(getAttr(child, "src") ?? ""),
        alt: String(getAttr(child, "alt") ?? ""),
      };
    } else {
      content = {
        kind: "simulation",
        component: String(child.name),
        props: collectProps(child),
      };
    }
  }
  if (!content) throw new Error(`SceneCard with no child image or simulation at ${lineOf(node)}`);
  return { type: "figure", caption, content };
}

// MDX wraps single-line JSX inside a `paragraph` node when the tag appears on
// a line with prose-like content (e.g. `<tr><th>…</th></tr>` on one line).
// Flatten those wrappers and return only JSX element children, regardless of
// whether they're flow or text variants. Tags like <tr> at block position
// come through as mdxJsxFlowElement; when nested inline they arrive as
// mdxJsxTextElement — we accept both.
function flattenTableChildren(children: any[] | undefined): any[] {
  const out: any[] = [];
  for (const child of children ?? []) {
    if (!child) continue;
    if (child.type === "paragraph") {
      out.push(...flattenTableChildren(child.children));
    } else if (child.type === "mdxJsxFlowElement" || child.type === "mdxJsxTextElement") {
      out.push(child);
    } else if (!isBlank(child)) {
      throw unsupported(child, "in table");
    }
  }
  return out;
}

function mapTableRow(tr: any): Inline[][] {
  return flattenTableChildren(tr.children).map((c: any) => {
    if (c.name !== "th" && c.name !== "td") throw unsupported(c, "in table row");
    return mapInlines(c.children ?? []);
  });
}

function mapTable(node: any): Block {
  let header: Inline[][] | undefined;
  const rows: Inline[][][] = [];
  for (const child of flattenTableChildren(node.children)) {
    if (child.name === "thead") {
      for (const hr of flattenTableChildren(child.children)) {
        if (hr.name !== "tr" || header) throw unsupported(hr, "in table header");
        header = mapTableRow(hr);
      }
    } else if (child.name === "tbody") {
      for (const tr of flattenTableChildren(child.children)) {
        if (tr.name !== "tr") throw unsupported(tr, "in table body");
        rows.push(mapTableRow(tr));
      }
    } else if (child.name === "tr") {
      // Tables without tbody — treat as body row.
      rows.push(mapTableRow(child));
    } else {
      throw unsupported(child, "in table");
    }
  }
  return { type: "table", header, rows };
}

function mapCallout(node: any): Block {
  const variant = (getAttr(node, "variant") ?? "aside") as CalloutVariant;
  const children: Block[] = [];
  mapFlowChildren(node.children, children);
  return { type: "callout", variant, children };
}

// Tags inside a line of text that are flattened to what they hold. MDX reads
// `<EquationBlock>$$x$$</EquationBlock>` on one line as inline, hence the last
// two.
const FLATTENED_INLINE = new Set(["span", "div", "sub", "sup", "br", "EquationBlock", "Callout"]);

function mapInlines(nodes: any[]): Inline[] {
  const out: Inline[] = [];
  for (const n of nodes ?? []) {
    if (n.type === "text")      out.push(String(n.value));
    else if (n.type === "emphasis")     out.push({ kind: "em",     inlines: mapInlines(n.children) });
    else if (n.type === "strong")       out.push({ kind: "strong", inlines: mapInlines(n.children) });
    else if (n.type === "inlineCode")   out.push({ kind: "code",   text: String(n.value) });
    else if (n.type === "inlineMath")   out.push({ kind: "formula", tex: String(n.value) });
    else if (n.type === "link")         out.push({ kind: "link",   href: String(n.url), text: collectText(n) });
    else if (n.type === "mdxJsxTextElement" && n.name === "PhysicistLink") {
      out.push({
        kind: "physicist",
        slug: String(getAttr(n, "slug") ?? ""),
        text: collectText(n),
      });
    } else if (n.type === "mdxJsxTextElement" && n.name === "Term") {
      out.push({
        kind: "term",
        slug: String(getAttr(n, "slug") ?? ""),
        text: collectText(n) || undefined,
      });
    } else if (n.type === "mdxTextExpression") {
      const text = expressionText(n);
      if (text === null) throw unsupported(n, "in text (write symbols as $…$)");
      if (text) out.push(text);
    } else if (
      n.type === "paragraph" ||
      (n.type === "mdxJsxTextElement" && FLATTENED_INLINE.has(n.name))
    ) {
      checkAttributes(n);
      if (n.name === "EquationBlock" && (getAttr(n, "tex") ?? getAttr(n, "latex")) !== undefined) {
        throw unsupported(n, "with a tex attribute in text");
      }
      out.push(...mapInlines(n.children));
    } else {
      throw unsupported(n, "in text");
    }
  }
  return out;
}

/** The plain text of a link, a term or a text equation, which hold no markup. */
function collectText(node: any): string {
  if (node.type === "text" || node.type === "inlineCode") return String(node.value);
  if (node.type === "mdxTextExpression" || node.type === "mdxFlowExpression") {
    const text = expressionText(node);
    if (text !== null) return text;
  }
  if (!node.children) throw unsupported(node, "in plain text");
  return (node.children as any[]).map(collectText).join("");
}

function getAttr(node: any, name: string): unknown {
  for (const a of node.attributes ?? []) {
    if (a.name !== name) continue;
    if (typeof a.value === "string") return a.value;
    // Expression attribute — try its static value.
    return a.value?.value ?? undefined;
  }
  return undefined;
}

function collectProps(node: any): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const a of node.attributes ?? []) {
    if (!a.name) continue;
    if (typeof a.value === "string") { out[a.name] = a.value; continue; }
    // Expression attribute. Short-value forms first.
    const raw = a.value?.value;
    if (raw === undefined) { out[a.name] = true; continue; }
    const num = Number(raw);
    if (Number.isFinite(num)) { out[a.name] = num; continue; }
    if (typeof raw === "string") {
      const trimmed = raw.trim();
      if (trimmed === "true")  { out[a.name] = true;  continue; }
      if (trimmed === "false") { out[a.name] = false; continue; }
      const evaluated = tryEvalNumber(trimmed);
      if (evaluated !== null) { out[a.name] = evaluated; continue; }
    }
    out[a.name] = raw;
  }
  return out;
}
