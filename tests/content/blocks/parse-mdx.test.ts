import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parseMdx, type ParsedDoc } from "@/scripts/content/parse-mdx";

const FIXTURES = path.resolve(__dirname, "..", "fixtures");

const names = readdirSync(FIXTURES)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => f.replace(/\.mdx$/, ""));

describe("parseMdx — fixtures", () => {
  for (const name of names) {
    it(`parses ${name}`, () => {
      const mdx = readFileSync(path.join(FIXTURES, `${name}.mdx`), "utf8");
      const expected = JSON.parse(
        readFileSync(path.join(FIXTURES, `${name}.expected.json`), "utf8"),
      );
      expect(parseMdx(mdx)).toEqual(expected);
    });
  }
});

describe("parseMdx — golden: real topic", () => {
  it("the-simple-pendulum matches golden", () => {
    const mdx = readFileSync(
      path.resolve(__dirname, "../../..", "app/[locale]/(topics)/classical-mechanics/the-simple-pendulum/content.en.mdx"),
      "utf8",
    );
    const expected = JSON.parse(
      readFileSync(
        path.resolve(__dirname, "..", "fixtures/golden/the-simple-pendulum.expected.json"),
        "utf8",
      ),
    );
    const result: ParsedDoc = parseMdx(mdx);
    expect(result).toEqual(expected);
  });
});

/** The blocks of a document holding only `body`. */
const blocksOf = (body: string) => parseMdx(body).blocks;

describe("parseMdx — lists", () => {
  it("keeps bold, links, terms, code and maths inside items", () => {
    const [list] = blocksOf(
      '- **Bold** and [a link](/x)\n- <Term slug="torque">twist</Term>, `code`, $E = mc^2$',
    );
    expect(list).toEqual({
      type: "list",
      ordered: false,
      items: [
        [{ kind: "strong", inlines: ["Bold"] }, " and ", { kind: "link", href: "/x", text: "a link" }],
        [
          { kind: "term", slug: "torque", text: "twist" },
          ", ",
          { kind: "code", text: "code" },
          ", ",
          { kind: "formula", tex: "E = mc^2" },
        ],
      ],
    });
  });

  it("reads numbered lists, also with blank lines between items", () => {
    expect(blocksOf("1. One\n\n2. Two")).toEqual([
      { type: "list", ordered: true, items: [["One"], ["Two"]] },
    ]);
  });

  it("reads a list inside a section and a callout", () => {
    const [section] = blocksOf(
      '<Section index={1} title="S">\n<Callout variant="note">\n- One\n</Callout>\n</Section>',
    );
    expect(section).toMatchObject({
      children: [{ type: "callout", children: [{ type: "list", items: [["One"]] }] }],
    });
  });

  // A stored list item is one run of text: anything more must be rewritten in
  // the article rather than lost.
  it.each([
    ["a nested list", "- One\n  - Inner", /list item.*line 1/],
    ["a second paragraph", "- One\n\n  More", /list item.*line 1/],
    ["display maths", "- One\n\n  $$\n  x\n  $$", /list item.*line 1/],
    ["a start other than 1", "3. Three", /starts at 3.*line 1/],
  ])("refuses %s", (_, source, message) => {
    expect(() => parseMdx(source)).toThrow(message);
  });
});

describe("parseMdx — quotes", () => {
  it("turns a quote into its paragraphs", () => {
    expect(blocksOf("> *First.*\n>\n> Second.")).toEqual([
      { type: "paragraph", inlines: [{ kind: "em", inlines: ["First."] }] },
      { type: "paragraph", inlines: ["Second."] },
    ]);
  });
});

describe("parseMdx — equation captions", () => {
  it("keeps the text under an equation given as an attribute", () => {
    expect(
      blocksOf('<EquationBlock id="EQ.01" tex="x">\n  The **thing**.\n</EquationBlock>'),
    ).toEqual([
      { type: "equation", id: "EQ.01", tex: "x" },
      { type: "paragraph", inlines: ["The ", { kind: "strong", inlines: ["thing"] }, "."] },
    ]);
  });
});

describe("parseMdx — expressions", () => {
  it("skips comments and reads string literals", () => {
    expect(blocksOf('{/* note */}\n\nA{" "}B{/* note */}')).toEqual([
      { type: "paragraph", inlines: ["A", " ", "B"] },
    ]);
  });
});

describe("parseMdx — nothing is dropped silently", () => {
  it.each([
    ["a Markdown heading", "Text\n\n## Title", /heading.*line 3/],
    ["a code block", "```\ncode\n```", /code.*line 1/],
    ["a rule", "Text\n\n---", /thematicBreak.*line 3/],
    ["an unknown block tag", "<Widget>\nText\n</Widget>", /<Widget>.*line 1/],
    ["an unknown inline tag", "Text <Widget>x</Widget>", /<Widget>.*line 1/],
    ["an image", "Text ![alt](/x.png)", /image.*line 1/],
    ["a symbol in braces", "The tensor F^{μν}", /mdxTextExpression.*line 1/],
    ["a block expression", "{value}", /mdxFlowExpression.*line 1/],
    ["maths in link text", "[$x$](/x)", /inlineMath.*line 1/],
    ["text beside a figure", "<SceneCard>\n<AScene />\n\nText\n</SceneCard>", /SceneCard.*line 4/],
    ["two figures in a card", "<SceneCard>\n<AScene />\n<BScene />\n</SceneCard>", /SceneCard.*line 3/],
    ["words in an unknown attribute", '<EquationBlock tex="x" caption="Words" />', /"caption" on <EquationBlock>.*line 1/],
    ["a table footer", "<table>\n<tfoot>\n<tr><td>x</td></tr>\n</tfoot>\n</table>", /<tfoot>.*line 2/],
  ])("refuses %s", (_, source, message) => {
    expect(() => parseMdx(source)).toThrow(message);
  });
});
