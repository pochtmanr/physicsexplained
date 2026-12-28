import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import en from "@/messages/en/support.json";
import he from "@/messages/he/support.json";
import enLegal from "@/messages/en/legal.json";
import heLegal from "@/messages/he/legal.json";
import { SUPPORT_CATEGORIES } from "@/lib/support/validate";

// The /support page reads these keys by name; a missing one would show a raw
// key. QUESTIONS mirrors the list in the page.
const page = readFileSync("app/[locale]/support/page.tsx", "utf8");
const QUESTIONS = (/const QUESTIONS = \[([^\]]*)\]/s.exec(page)?.[1].match(/"[^"]+"/g) ?? []).map((q) => q.slice(1, -1));

/** Every key path of a messages object, e.g. "form.result.sent". */
function paths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) => paths(child, prefix ? `${prefix}.${key}` : key));
}

describe("support page strings", () => {
  it("has the same keys in English and Hebrew", () => {
    expect(paths(he).sort()).toEqual(paths(en).sort());
  });

  it.each([
    ["en", en],
    ["he", he],
  ] as const)("has a question and an answer for every FAQ entry (%s)", (_locale, m) => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(10);
    expect(Object.keys(m.faq.items).sort()).toEqual([...QUESTIONS].sort());
    for (const item of Object.values(m.faq.items)) {
      expect(item.q.length).toBeGreaterThan(5);
      expect(item.a.length).toBeGreaterThan(20);
    }
  });

  it.each([
    ["en", en],
    ["he", he],
  ] as const)("names every category and puts the ticket number in the result line (%s)", (_locale, m) => {
    expect(Object.keys(m.form.categories).sort()).toEqual([...SUPPORT_CATEGORIES].sort());
    expect(m.form.result.sent).toContain("{number}");
  });

  it("is written in Hebrew, not copied from English", () => {
    for (const id of QUESTIONS) {
      const item = (he.faq.items as Record<string, { q: string; a: string }>)[id];
      expect(item.q, id).toMatch(/[\u0590-\u05FF]/);
      expect(item.a, id).toMatch(/[\u0590-\u05FF]/);
    }
  });

  it("does not promise a refund the Terms do not", () => {
    // The Terms say only "write to us and we will look into it". The answer may not go further.
    expect(en.faq.items.refunds.a).not.toMatch(/\d+\s*(day|hour)|money[- ]back|guarantee|full refund/i);
  });
});

describe("privacy page", () => {
  it.each([
    ["en", enLegal],
    ["he", heLegal],
  ] as const)("says what a support request holds and that it is kept 24 months (%s)", (_locale, legal) => {
    const row = legal.privacy.data.rows.support;
    for (const text of [row.what, row.why, row.basis]) expect(text.length).toBeGreaterThan(5);
    expect(row.kept).toContain("24");
    expect(row.why).toContain("Anthropic");
    expect(readFileSync("app/[locale]/privacy/page.tsx", "utf8")).toContain('"support",');
    // The same period the database sweep uses.
    expect(readFileSync("supabase/migrations/0037_support.sql", "utf8")).toContain("interval '24 months'");
  });
});
