// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({
  getSsrClient: vi.fn(),
  getServiceClient: vi.fn(),
}));

import { getServiceClient } from "@/lib/supabase-server";
import { makeDefaultDeps as makeOcrDeps } from "@/app/api/problems/ocr/deps";
import { makeDefaultDeps as makeCheckDeps } from "@/app/api/problems/[id]/check/deps";

/** A service client whose user_billing read returns `row`, recording the columns asked for. */
function fakeDb(row: Record<string, unknown> | null) {
  const selected: string[] = [];
  const client = {
    from: () => ({
      select: (cols: string) => {
        selected.push(cols);
        return { eq: () => ({ maybeSingle: async () => ({ data: row, error: null }) }) };
      },
    }),
  };
  vi.mocked(getServiceClient).mockReturnValue(client as unknown as ReturnType<typeof getServiceClient>);
  return selected;
}

describe("daily quota reads", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-17T08:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  it("OCR: a count stored today is what was used today", async () => {
    const selected = fakeDb({ plan: "free", problem_ocr_used_today: 1, problem_usage_day: "2026-12-17" });
    expect(await makeOcrDeps().getQuota("u1")).toEqual({ plan: "free", ocrUsedToday: 1 });
    expect(selected[0]).toContain("problem_usage_day");
  });

  it("OCR: a count stored yesterday no longer counts", async () => {
    fakeDb({ plan: "free", problem_ocr_used_today: 1, problem_usage_day: "2026-12-16" });
    expect(await makeOcrDeps().getQuota("u1")).toEqual({ plan: "free", ocrUsedToday: 0 });
  });

  it("OCR: a count with no stored day (written before the reset existed) no longer counts", async () => {
    fakeDb({ plan: "free", problem_ocr_used_today: 1, problem_usage_day: null });
    expect(await makeOcrDeps().getQuota("u1")).toEqual({ plan: "free", ocrUsedToday: 0 });
  });

  it("diagnoses: a count stored today is what was used today", async () => {
    const selected = fakeDb({ plan: "free", problem_diagnoses_used_today: 5, problem_usage_day: "2026-12-17" });
    expect(await makeCheckDeps().getQuota("u1")).toEqual({ plan: "free", diagnosesUsedToday: 5 });
    expect(selected[0]).toContain("problem_usage_day");
  });

  it("diagnoses: a count stored yesterday no longer counts", async () => {
    fakeDb({ plan: "free", problem_diagnoses_used_today: 5, problem_usage_day: "2026-12-16" });
    expect(await makeCheckDeps().getQuota("u1")).toEqual({ plan: "free", diagnosesUsedToday: 0 });
  });

  it("a user with no billing row is a free user who has used nothing", async () => {
    fakeDb(null);
    expect(await makeOcrDeps().getQuota("u1")).toEqual({ plan: "free", ocrUsedToday: 0 });
    expect(await makeCheckDeps().getQuota("u1")).toEqual({ plan: "free", diagnosesUsedToday: 0 });
  });
});
