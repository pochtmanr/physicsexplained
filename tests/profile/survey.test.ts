import { describe, it, expect } from "vitest";
import en from "@/messages/en/dashboard.json";
import he from "@/messages/he/dashboard.json";
import { COUNTRY_CODES, guessCountry } from "@/lib/profile/country-guess";
import {
  EMPTY_SURVEY,
  EXAM_MAX,
  FIELD_MAX,
  FIELD_SUGGESTIONS,
  GOALS,
  HEARD_FROM,
  LEVELS,
  ROLES,
  hasAnswers,
  parseSurvey,
  welcomePath,
} from "@/lib/profile/survey";
import { BRANCH_SLUGS } from "@/lib/profile/survey-branches";

const parse = (input: unknown) => parseSurvey(input, BRANCH_SLUGS);

describe("parseSurvey", () => {
  it("returns only the keys it was given", () => {
    expect(parse({ role: "teacher" })).toEqual({ role: "teacher" });
    expect(parse({})).toEqual({});
  });

  it("accepts every option the form offers", () => {
    for (const role of ROLES) expect(parse({ role })).toEqual({ role });
    for (const level of LEVELS) expect(parse({ level })).toEqual({ level });
    for (const heardFrom of HEARD_FROM) expect(parse({ heardFrom })).toEqual({ heardFrom });
    expect(parse({ goals: [...GOALS], exam: "A-level" })).toEqual({ goals: [...GOALS], exam: "A-level" });
    expect(parse({ branches: [...BRANCH_SLUGS] })).toEqual({ branches: [...BRANCH_SLUGS] });
  });

  it("refuses values the form could not have sent", () => {
    expect(parse({ role: "admin" })).toBeNull();
    expect(parse({ level: 3 })).toBeNull();
    expect(parse({ goals: ["exam_prep", "money"] })).toBeNull();
    expect(parse({ goals: "exam_prep" })).toBeNull();
    expect(parse({ branches: ["astrology"] })).toBeNull();
    expect(parse({ heardFrom: ["search"] })).toBeNull();
    expect(parse({ country: "il" })).toBeNull();
    expect(parse({ country: "ISR" })).toBeNull();
    expect(parse(null)).toBeNull();
    expect(parse([])).toBeNull();
    expect(parse("role=teacher")).toBeNull();
  });

  it("limits and tidies free text", () => {
    expect(parse({ field: "  Mechanical\nengineering " })).toEqual({ field: "Mechanical engineering" });
    expect(parse({ field: "x".repeat(FIELD_MAX) })).toEqual({ field: "x".repeat(FIELD_MAX) });
    expect(parse({ field: "x".repeat(FIELD_MAX + 1) })).toBeNull();
    expect(parse({ goals: ["exam_prep"], exam: "x".repeat(EXAM_MAX + 1) })).toBeNull();
    expect(parse({ field: "   " })).toEqual({ field: null });
  });

  it("clears an answer with null or an empty value", () => {
    expect(parse({ role: null, level: "", country: "", field: null })).toEqual({
      role: null,
      level: null,
      country: null,
      field: null,
    });
  });

  it("drops the exam when exam preparation is not a goal", () => {
    expect(parse({ goals: ["curiosity"], exam: "A-level" })).toEqual({ goals: ["curiosity"], exam: null });
  });

  it("removes repeated choices", () => {
    expect(parse({ goals: ["curiosity", "curiosity"] })).toEqual({ goals: ["curiosity"], exam: null });
  });

  it("ignores keys that are not answers", () => {
    expect(parse({ user_id: "someone-else", welcomed_at: null, role: "other" })).toEqual({ role: "other" });
  });
});

describe("hasAnswers", () => {
  it("is false for the empty survey and true once anything is answered", () => {
    expect(hasAnswers(EMPTY_SURVEY)).toBe(false);
    expect(hasAnswers({ ...EMPTY_SURVEY, country: "IL" })).toBe(true);
    expect(hasAnswers({ ...EMPTY_SURVEY, branches: ["quantum"] })).toBe(true);
  });
});

describe("welcomePath", () => {
  const to = (next: string) => welcomePath(next, ["en", "he"], "en");

  it("keeps the language of the page the reader was heading to", () => {
    expect(to("/dashboard")).toBe("/welcome?next=%2Fdashboard");
    expect(to("/en/dashboard")).toBe("/welcome?next=%2Fen%2Fdashboard");
    expect(to("/he/dashboard/saved")).toBe("/he/welcome?next=%2Fhe%2Fdashboard%2Fsaved");
  });

  it("never points the welcome page at itself", () => {
    expect(to("/welcome")).toBeNull();
    expect(to("/he/welcome?next=%2Fhe")).toBeNull();
    expect(to("/welcome-back")).not.toBeNull();
  });
});

describe("guessCountry", () => {
  it("prefers the time zone, then a language region, then Hebrew", () => {
    expect(guessCountry("Asia/Jerusalem", ["en-US"], "en")).toBe("IL");
    expect(guessCountry("Etc/UTC", ["en-GB", "en"], "en")).toBe("GB");
    expect(guessCountry(undefined, ["zh-Hant-TW"], "en")).toBe("TW");
    expect(guessCountry(undefined, ["he"], "he")).toBe("IL");
    expect(guessCountry(undefined, ["en"], "en")).toBeNull();
  });

  it("offers each country once", () => {
    expect(new Set(COUNTRY_CODES).size).toBe(COUNTRY_CODES.length);
    for (const code of COUNTRY_CODES) expect(code).toMatch(/^[A-Z]{2}$/);
  });
});

describe("survey strings", () => {
  for (const [name, messages] of [
    ["en", en],
    ["he", he],
  ] as const) {
    it(`names every option in ${name}`, () => {
      const s = messages.survey;
      for (const role of ROLES) expect(s.role.options[role]).toBeTruthy();
      for (const level of LEVELS) {
        expect(s.level.options[level]).toBeTruthy();
        expect(s.level.hints[level]).toBeTruthy();
      }
      for (const goal of GOALS) expect(s.goals.options[goal]).toBeTruthy();
      for (const source of HEARD_FROM) expect(s.heardFrom.options[source]).toBeTruthy();
      for (const key of FIELD_SUGGESTIONS) expect(s.field.suggestions[key]).toBeTruthy();
      for (const slug of BRANCH_SLUGS) {
        expect((s.branches.names as Record<string, string>)[slug], slug).toBeTruthy();
      }
    });
  }
});
