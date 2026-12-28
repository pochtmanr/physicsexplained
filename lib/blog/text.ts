// What can be counted in a post's blocks: its words, its reading time and its
// links into the site. Pure, so the editor's checklist and the publish
// endpoint give the same answer.

import type { Block, Inline } from "@/lib/content/blocks";
import { SITE } from "@/lib/seo/config";

const WORDS_PER_MINUTE = 220;

function inlineText(inline: Inline): string {
  if (typeof inline === "string") return inline;
  switch (inline.kind) {
    case "em":
    case "strong":
      return inline.inlines.map(inlineText).join("");
    case "code":
      return inline.text;
    case "formula":
      return "";
    case "link":
      return inline.text;
    case "term":
    case "physicist":
      return inline.text ?? inline.slug.replace(/-/g, " ");
  }
}

function inlinesText(inlines: readonly Inline[]): string {
  return inlines.map(inlineText).join("");
}

/** The words a reader reads, in order; formulas and figures are left out. */
export function blocksText(blocks: readonly Block[]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    switch (block.type) {
      case "section":
        parts.push(block.title, blocksText(block.children));
        break;
      case "heading":
        parts.push(block.text);
        break;
      case "paragraph":
      case "quote":
        parts.push(inlinesText(block.inlines));
        break;
      case "equation":
        if (block.prose) parts.push(block.prose);
        break;
      case "figure":
        if (block.caption) parts.push(block.caption);
        break;
      case "callout":
        parts.push(blocksText(block.children));
        break;
      case "list":
        parts.push(...block.items.map(inlinesText));
        break;
      case "table":
        if (block.header) parts.push(...block.header.map(inlinesText));
        for (const row of block.rows) parts.push(...row.map(inlinesText));
        break;
    }
  }
  return parts.filter(Boolean).join("\n");
}

export function countWords(blocks: readonly Block[]): number {
  const text = blocksText(blocks).trim();
  return text ? text.split(/\s+/).length : 0;
}

/** Whole minutes to read `words` words, never less than one. */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** True for an address on this site: a path, or a full address under the site's own. */
export function isInternalHref(href: string): boolean {
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  return href === SITE.baseUrl || href.startsWith(`${SITE.baseUrl}/`);
}

function inlineLinks(inline: Inline, out: Set<string>): void {
  if (typeof inline === "string") return;
  switch (inline.kind) {
    case "em":
    case "strong":
      for (const child of inline.inlines) inlineLinks(child, out);
      break;
    case "link":
      if (isInternalHref(inline.href)) out.add(inline.href.replace(SITE.baseUrl, "") || "/");
      break;
    case "term":
      out.add(`/dictionary/${inline.slug}`);
      break;
    case "physicist":
      out.add(`/physicists/${inline.slug}`);
      break;
    case "code":
    case "formula":
      break;
  }
}

/**
 * The pages of the site a post's text links to, each once. A live figure
 * counts too: it is the site's own, running inside the post.
 */
export function internalLinks(blocks: readonly Block[]): string[] {
  const out = new Set<string>();
  const walk = (list: readonly Block[]) => {
    for (const block of list) {
      switch (block.type) {
        case "section":
        case "callout":
          walk(block.children);
          break;
        case "paragraph":
        case "quote":
          for (const inline of block.inlines) inlineLinks(inline, out);
          break;
        case "list":
          for (const item of block.items) for (const inline of item) inlineLinks(inline, out);
          break;
        case "table":
          for (const cell of block.header ?? []) for (const inline of cell) inlineLinks(inline, out);
          for (const row of block.rows) for (const cell of row) for (const inline of cell) inlineLinks(inline, out);
          break;
        case "figure":
          if (block.content.kind === "simulation") out.add(`figure:${block.content.component}`);
          break;
        case "heading":
        case "equation":
          break;
      }
    }
  };
  walk(blocks);
  return [...out];
}
