import { beforeEach, describe, expect, it, vi } from "vitest";

// Rows the fake database holds, keyed by `${id}:${locale}`.
const rows = new Map<string, Record<string, unknown>>();

vi.mock("@/lib/supabase-server", () => ({
  getServiceClient: () => ({
    from: () => {
      const filter: Record<string, string> = {};
      const query = {
        select: () => query,
        eq: (column: string, value: string) => {
          filter[column] = value;
          return query;
        },
        maybeSingle: async () => ({
          data: rows.get(`${filter.problem_id ?? filter.slug}:${filter.locale}`) ?? null,
        }),
      };
      return query;
    },
  }),
}));

import { getProblemStringsOrEnglish } from "@/lib/problems/strings";
import { getEquationStringsOrEnglish } from "@/lib/problems/equation-strings";

const problemRow = (statement: string) => ({ statement, steps_json: {}, walkthrough: "" });
const equationRow = (name: string) => ({
  name,
  what_it_solves: "",
  when_to_use: "",
  when_not_to: "",
  common_mistakes: "",
});

describe("strings in the reader's language, or English", () => {
  beforeEach(() => rows.clear());

  it("uses the translation when there is one", async () => {
    rows.set("p1:en", problemRow("English"));
    rows.set("p1:he", problemRow("עברית"));
    const found = await getProblemStringsOrEnglish("p1", "he");
    expect(found?.strings.statement).toBe("עברית");
    expect(found?.inEnglish).toBe(false);
  });

  it("falls back to English and says so", async () => {
    rows.set("p1:en", problemRow("English"));
    const found = await getProblemStringsOrEnglish("p1", "he");
    expect(found?.strings.statement).toBe("English");
    expect(found?.inEnglish).toBe(true);
  });

  it("is null when the problem has no text at all", async () => {
    expect(await getProblemStringsOrEnglish("p1", "he")).toBeNull();
    expect(await getProblemStringsOrEnglish("p1", "en")).toBeNull();
  });

  it("does the same for equations", async () => {
    rows.set("eq1:en", equationRow("Coulomb's Law"));
    const found = await getEquationStringsOrEnglish("eq1", "he");
    expect(found?.strings.name).toBe("Coulomb's Law");
    expect(found?.inEnglish).toBe(true);
    expect(await getEquationStringsOrEnglish("eq2", "he")).toBeNull();
  });
});
