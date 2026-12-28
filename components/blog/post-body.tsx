import type { Block } from "@/lib/content/blocks";
import { ContentBlocks } from "@/components/content/content-blocks";
import styles from "@/components/layout/article.module.css";

/**
 * A post's text. Sections bring their own numbered heading and prose
 * styling; anything written outside a section (an opening paragraph, say)
 * is given the same prose styling here.
 */
export function PostBody({ blocks }: { blocks: Block[] }) {
  const runs: { section: boolean; blocks: Block[] }[] = [];
  for (const block of blocks) {
    const section = block.type === "section";
    const last = runs[runs.length - 1];
    if (last && last.section === section) last.blocks.push(block);
    else runs.push({ section, blocks: [block] });
  }
  return (
    <>
      {runs.map((run, i) =>
        run.section ? (
          <ContentBlocks key={i} blocks={run.blocks} />
        ) : (
          <div
            key={i}
            className={`${styles.measure} prose prose-invert mb-10 max-w-none text-lg text-[var(--color-fg-0)] md:mb-14`}
          >
            <ContentBlocks blocks={run.blocks} />
          </div>
        ),
      )}
    </>
  );
}
