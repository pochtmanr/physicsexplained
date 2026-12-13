import { describe, expect, it } from "vitest";
import type { Block } from "@/lib/content/blocks";
import { setFormulasApart } from "@/lib/content/display-equations";

const formula = (tex: string): Block => ({ type: "paragraph", inlines: [{ kind: "formula", tex }] });
const section = (children: Block[]): Block => ({ type: "section", index: 1, title: "S", children });

describe("setFormulasApart", () => {
  it("numbers formulas that stand alone, across sections", () => {
    expect(setFormulasApart([section([formula("a")]), section([formula("b")])])).toEqual([
      section([{ type: "equation", id: "EQ.01", tex: "a" }]),
      section([{ type: "equation", id: "EQ.02", tex: "b" }]),
    ]);
  });

  it("leaves formulas inside a sentence where they are", () => {
    const blocks: Block[] = [
      { type: "paragraph", inlines: ["so ", { kind: "formula", tex: "a" }, " holds"] },
    ];
    expect(setFormulasApart(blocks)).toEqual(blocks);
  });

  it("gives no number where the article already has its own", () => {
    const own: Block = { type: "equation", id: "EQ.01", tex: "x" };
    expect(setFormulasApart([section([own]), formula("a")])).toEqual([
      section([own]),
      { type: "equation", tex: "a" },
    ]);
  });
});
