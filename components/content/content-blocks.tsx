import clsx from "clsx";
import katex from "katex";
import type { Block } from "@/lib/content/blocks";
import { setFormulasApart } from "@/lib/content/display-equations";
import { ContentInline } from "@/components/content/content-inline";
import { Section } from "@/components/layout/section";
import { SceneCard } from "@/components/layout/scene-card";
import { EquationBlock } from "@/components/math/equation-block";
import { Callout } from "@/components/layout/callout";
import { FigureInner } from "@/components/content/figure-inner";
import { FigureGuide } from "@/components/content/figure-guide";
import { getFigureGuide, type FigureGuide as Guide } from "@/lib/content/figure-guides";
// Only pages that show maths load KaTeX's stylesheet.
import "katex/dist/katex.min.css";

type Paragraph = Extract<Block, { type: "paragraph" }>;

/**
 * The paragraphs an article wrote about a figure: up to `before` directly
 * above it and `after` directly below it, among its siblings. Counting stops
 * at anything that is not a paragraph, so a guide never quotes across an
 * equation, a callout or another figure.
 */
export function figureProse(blocks: readonly Block[], index: number, guide: Guide): Paragraph[] {
  const before: Paragraph[] = [];
  for (let i = index - 1; i >= 0 && before.length < guide.prose.before; i--) {
    const block = blocks[i];
    if (block.type !== "paragraph") break;
    before.unshift(block);
  }
  const after: Paragraph[] = [];
  for (let i = index + 1; i < blocks.length && after.length < guide.prose.after; i++) {
    const block = blocks[i];
    if (block.type !== "paragraph") break;
    after.push(block);
  }
  return [...before, ...after];
}

export function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return <BlockList blocks={setFormulasApart(blocks)} />;
}

function BlockList({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <BlockNode key={i} block={block} blocks={blocks} index={i} />
      ))}
    </>
  );
}

function BlockNode({
  block,
  blocks,
  index,
}: {
  block: Block;
  /** The block's siblings and its place among them. */
  blocks: readonly Block[];
  index: number;
}) {
  switch (block.type) {
    case "section":
      return (
        <Section index={block.index} title={block.title}>
          <BlockList blocks={block.children} />
        </Section>
      );

    case "heading": {
      const Tag = (`h${block.level}` as "h3" | "h4");
      return <Tag>{block.text}</Tag>;
    }

    case "paragraph":
      return <p><ContentInline inlines={block.inlines} /></p>;

    case "equation": {
      if (block.tex) {
        const html = katex.renderToString(block.tex, { throwOnError: true, displayMode: true });
        return (
          <EquationBlock id={block.id} tex={block.tex}>
            <span dangerouslySetInnerHTML={{ __html: html }} />
          </EquationBlock>
        );
      }
      if (block.prose) {
        return (
          <EquationBlock id={block.id}>
            <span className="font-mono text-lg">{block.prose}</span>
          </EquationBlock>
        );
      }
      return null;
    }

    case "figure": {
      const guide =
        block.content.kind === "simulation" ? getFigureGuide(block.content.component) : undefined;
      return (
        <SceneCard
          caption={block.caption}
          guide={
            guide ? (
              <FigureGuide guide={guide} prose={figureProse(blocks, index, guide)} />
            ) : undefined
          }
        >
          <FigureInner content={block.content} />
        </SceneCard>
      );
    }

    case "callout":
      return (
        <Callout variant={block.variant}>
          <BlockList blocks={block.children} />
        </Callout>
      );

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        // Tailwind's reset removes the markers and the indent.
        <Tag
          className={clsx(
            "my-4 space-y-2 ps-6 marker:text-[var(--color-fg-3)]",
            block.ordered ? "list-decimal" : "list-disc",
          )}
        >
          {block.items.map((item, i) => (
            <li key={i}><ContentInline inlines={item} /></li>
          ))}
        </Tag>
      );
    }

    case "quote":
      return (
        <figure className="my-8 border-s-2 border-[var(--color-cyan)] ps-5">
          <blockquote className="text-lg italic leading-relaxed text-[var(--color-fg-0)]">
            <p><ContentInline inlines={block.inlines} /></p>
          </blockquote>
          {block.cite ? (
            <figcaption className="mt-2 text-sm text-[var(--color-fg-2)]">{block.cite}</figcaption>
          ) : null}
        </figure>
      );

    case "table":
      // A rounded well that scrolls sideways when the table is wider than
      // the column.
      return (
        <div className="my-8 overflow-x-auto rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] px-2 py-1.5 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
        <table>
          {block.header ? (
            <thead>
              <tr>{block.header.map((h, i) => (<th key={i}><ContentInline inlines={h} /></th>))}</tr>
            </thead>
          ) : null}
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (<td key={j}><ContentInline inlines={cell} /></td>))}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      );
  }
}

