import type { Block } from "@/lib/content/blocks";

/** The formula of a paragraph that holds nothing else; null for any other block. */
function loneFormula(block: Block): string | null {
  if (block.type !== "paragraph") return null;
  const inlines = block.inlines.filter((x) => typeof x !== "string" || x.trim() !== "");
  const only = inlines.length === 1 ? inlines[0] : null;
  return only && typeof only !== "string" && only.kind === "formula" ? only.tex : null;
}

function hasEquation(blocks: readonly Block[]): boolean {
  return blocks.some(
    (b) => b.type === "equation" || ("children" in b && hasEquation(b.children)),
  );
}

/**
 * Many articles store their main equations as a paragraph with one inline
 * formula in it, which would be set small, in running text. This turns each
 * of those into an equation block. They are numbered EQ.01, EQ.02… in reading
 * order, as in the articles that have real equation blocks; in an article
 * that mixes both they stay unnumbered, so no number appears twice.
 */
export function setFormulasApart(blocks: Block[]): Block[] {
  const numbered = !hasEquation(blocks);
  let count = 0;
  const convert = (list: Block[]): Block[] =>
    list.map((block) => {
      const tex = loneFormula(block);
      if (tex !== null) {
        count += 1;
        return numbered
          ? { type: "equation", id: `EQ.${String(count).padStart(2, "0")}`, tex }
          : { type: "equation", tex };
      }
      return "children" in block ? { ...block, children: convert(block.children) } : block;
    });
  return convert(blocks);
}
