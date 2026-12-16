import { describe, expect, it } from "vitest";
import { BOOKS, BOOK_LEVELS } from "@/lib/content/books";
import { PHYSICISTS } from "@/lib/content/physicists";
import { locales } from "@/i18n/config";
import en from "@/messages/en/library.json";
import he from "@/messages/he/library.json";

const TEXTS: Record<string, typeof en> = { en, he };

describe("the Library's book list", () => {
  it("has fifty books with unique slugs", () => {
    expect(BOOKS).toHaveLength(50);
    expect(new Set(BOOKS.map((b) => b.slug)).size).toBe(50);
  });

  it("puts every book in a known level, and every level has books", () => {
    for (const level of BOOK_LEVELS) {
      expect(BOOKS.some((b) => b.level === level)).toBe(true);
    }
    for (const book of BOOKS) expect(BOOK_LEVELS).toContain(book.level);
  });

  it("links authors only to physicists that have a page", () => {
    const slugs = new Set(PHYSICISTS.map((p) => p.slug));
    for (const book of BOOKS) {
      if (book.physicist) expect(slugs.has(book.physicist), book.slug).toBe(true);
    }
  });

  it("has a title, author and reason for every book in every locale", () => {
    for (const locale of locales) {
      const items = TEXTS[locale].items as Record<
        string,
        { title: string; author: string; why: string } | undefined
      >;
      for (const book of BOOKS) {
        const text = items[book.slug];
        expect(text, `${locale}: ${book.slug}`).toBeDefined();
        expect(text!.title.trim(), `${locale}: ${book.slug} title`).not.toBe("");
        expect(text!.author.trim(), `${locale}: ${book.slug} author`).not.toBe("");
        expect(text!.why.trim(), `${locale}: ${book.slug} why`).not.toBe("");
      }
      // No texts left over for a book that was removed from the list.
      expect(Object.keys(items).sort()).toEqual(BOOKS.map((b) => b.slug).sort());
    }
  });

  it("names every level in every locale", () => {
    for (const locale of locales) {
      for (const level of BOOK_LEVELS) {
        expect(TEXTS[locale].levels[level].label.trim()).not.toBe("");
      }
    }
  });
});
