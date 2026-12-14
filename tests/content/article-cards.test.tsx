import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { Callout, type CalloutVariant } from "@/components/layout/callout";
import { EquationBlock } from "@/components/math/equation-block";
import en from "@/messages/en/common.json";
import he from "@/messages/he/common.json";

describe("equation card", () => {
  it("shows its number only when it has one", () => {
    expect(renderToStaticMarkup(<EquationBlock id="EQ.02">x</EquationBlock>)).toContain("EQ.02");
    expect(renderToStaticMarkup(<EquationBlock>x</EquationBlock>)).not.toContain("<bdi>");
    expect(renderToStaticMarkup(<EquationBlock id="">x</EquationBlock>)).not.toContain("<bdi>");
  });
});

describe("callout", () => {
  it.each([["en", en], ["he", he]] as const)("names every kind in %s", (locale, common) => {
    for (const kind of ["intuition", "math", "warning", "info", "note"] satisfies CalloutVariant[]) {
      const html = renderToStaticMarkup(
        <NextIntlClientProvider locale={locale} messages={{ common }}>
          <Callout variant={kind}>body</Callout>
        </NextIntlClientProvider>,
      );
      expect(common.callout[kind]).not.toBe("");
      expect(html).toContain(common.callout[kind]);
    }
  });
});
