// @vitest-environment node
// The server render: no `window`, so formulas are drawn with KaTeX here.
import { describe, it, expect, vi } from "vitest";
import { renderToString } from "react-dom/server";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

// The copy button's labels: the key stands in for the text.
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

import { EquationGrid } from "@/components/equations/equation-grid";
import { EQUATIONS } from "@/lib/content/equations";

describe("equation list, server HTML", () => {
  const items = EQUATIONS.map((e) => ({
    slug: e.slug,
    name: `Name of ${e.slug}`,
    blurb: "",
    latex: e.latex,
  }));
  const html = renderToString(<EquationGrid items={items} />);

  it("has a link and a name for every equation", () => {
    for (const e of items) {
      expect(html).toContain(`href="/equations/${e.slug}"`);
      expect(html).toContain(`Name of ${e.slug}`);
    }
  });

  it("has every formula drawn, with MathML for screen readers", () => {
    expect(html.match(/id="equation-formula-/g)).toHaveLength(items.length);
    expect(html.match(/<span class="katex">/g)).toHaveLength(items.length);
    expect(html.match(/<math /g)).toHaveLength(items.length);
    expect(html).not.toContain("katex-error");
  });
});
