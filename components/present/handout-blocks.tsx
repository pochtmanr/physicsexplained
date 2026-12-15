import katex from "katex";
import type { ReactNode } from "react";
import type { Block, Inline } from "@/lib/content/blocks";
import { splitCaption } from "@/lib/content/figure-caption";
import { figureAnchor, figureIdFromTag } from "@/lib/saved/keys";
import { figureImageUrl } from "@/lib/storage-url";
import "katex/dist/katex.min.css";
import styles from "./handout.module.css";

export interface HandoutLabels {
  /** Callout variant → its name, e.g. "Intuition". */
  callout: (variant: string) => string;
  /** The line under a live figure, given where it can be opened. */
  interactive: (url: string) => string;
}

interface Context {
  /** The article's address; a figure's anchor is added to it. */
  url: string;
  labels: HandoutLabels;
}

/** Text for paper: emphasis and formulas kept, links as plain words. */
export function HandoutInline({ inlines }: { inlines: readonly Inline[] }): ReactNode {
  return inlines.map((node, i) => {
    if (typeof node === "string") return node;
    switch (node.kind) {
      case "em":
        return <em key={i}><HandoutInline inlines={node.inlines} /></em>;
      case "strong":
        return <strong key={i}><HandoutInline inlines={node.inlines} /></strong>;
      case "code":
        return <code key={i}>{node.text}</code>;
      case "formula":
        return (
          <span
            key={i}
            dir="ltr"
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(node.tex, { throwOnError: false, displayMode: false }),
            }}
          />
        );
      case "link":
        return node.text;
      case "term":
      case "physicist":
        return node.text ?? node.slug.replace(/-/g, " ");
    }
  });
}

function HandoutBlock({ block, ctx }: { block: Block; ctx: Context }) {
  switch (block.type) {
    case "section":
      return (
        <section className={styles.section}>
          <h2>{block.title}</h2>
          <HandoutBlocks blocks={block.children} {...ctx} />
        </section>
      );
    case "heading":
      return block.level === 3 ? <h3>{block.text}</h3> : <h4>{block.text}</h4>;
    case "paragraph":
      return <p><HandoutInline inlines={block.inlines} /></p>;
    case "equation":
      return (
        <div className={styles.equation}>
          {block.tex ? (
            <span
              dir="ltr"
              dangerouslySetInnerHTML={{
                __html: katex.renderToString(block.tex, { throwOnError: false, displayMode: true }),
              }}
            />
          ) : (
            <span>{block.prose}</span>
          )}
          {block.id ? <span className={styles.equationNumber}>{block.id}</span> : null}
        </div>
      );
    case "figure": {
      if (block.content.kind === "image") {
        return (
          <figure className={styles.figure}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={figureImageUrl(block.content.src)} alt={block.content.alt} />
            {block.caption ? <figcaption>{block.caption}</figcaption> : null}
          </figure>
        );
      }
      // A live figure cannot be printed: its caption, and where to open it.
      const caption = block.caption ? splitCaption(block.caption) : null;
      const id = caption ? figureIdFromTag(caption.tag) : null;
      const address = (id ? `${ctx.url}#${figureAnchor(id)}` : ctx.url).replace(/^https?:\/\//, "");
      return (
        <figure className={styles.liveFigure}>
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
          <p>{ctx.labels.interactive(address)}</p>
        </figure>
      );
    }
    case "callout":
      return (
        <aside className={styles.callout}>
          <strong>{ctx.labels.callout(block.variant)}</strong>
          <HandoutBlocks blocks={block.children} {...ctx} />
        </aside>
      );
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag>
          {block.items.map((item, i) => (
            <li key={i}><HandoutInline inlines={item} /></li>
          ))}
        </Tag>
      );
    }
    case "table":
      return (
        <table className={styles.table}>
          {block.header ? (
            <thead>
              <tr>{block.header.map((h, i) => (<th key={i}><HandoutInline inlines={h} /></th>))}</tr>
            </thead>
          ) : null}
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (<td key={j}><HandoutInline inlines={cell} /></td>))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

/** An article's blocks laid out for paper: one column, black on white. */
export function HandoutBlocks({ blocks, url, labels }: { blocks: readonly Block[] } & Context) {
  return blocks.map((block, i) => <HandoutBlock key={i} block={block} ctx={{ url, labels }} />);
}
