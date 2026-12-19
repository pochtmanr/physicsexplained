import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({
  getSsrClient: vi.fn(),
  getServiceClient: vi.fn(),
}));

import { POST } from "@/app/api/problems/[id]/check/route";
import { _resetCheckRouteDeps } from "@/app/api/problems/[id]/check/deps";
import type { Problem } from "@/lib/content/types";

const PROBLEM: Problem = {
  id: "p1",
  primaryTopicSlug: "vectors-and-projectile-motion",
  relatedTopicSlugs: [],
  difficulty: "easy",
  equationSlugs: ["projectile-range"],
  inputs: { v_0: { value: 30, units: "m/s" }, theta: { value: 0.5, units: "rad" } },
  steps: [{
    id: "vx",
    varName: "v_x",
    canonicalExpr: "v_0 * cos(theta)",
    units: "m/s",
    inputDomain: { v_0: [10, 50], theta: [0.1, 1.4] },
    toleranceRel: 1e-6,
  }],
  finalAnswerStepId: "vx",
  solverPath: "lib/problems/classical-mechanics/vectors-and-projectile-motion/p1.ts",
};

const STRINGS = {
  statement: "A ball at v_0 = 30 m/s, theta = 0.5 rad.",
  steps: { vx: { prompt: "Find x-velocity.", hint: "Project onto x.", commonMistakes: ["Used sin."] } },
};

function makeReq(body: object): Request {
  return new Request("http://localhost/api/problems/p1/check", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/problems/[id]/check", () => {
  let mockGetProblem: ReturnType<typeof vi.fn>;
  let mockGetStrings: ReturnType<typeof vi.fn>;
  let mockGetUser: ReturnType<typeof vi.fn>;
  let mockGetQuota: ReturnType<typeof vi.fn>;
  let mockBumpQuota: ReturnType<typeof vi.fn>;
  let mockInsertAttempt: ReturnType<typeof vi.fn>;
  let mockDiagnose: ReturnType<typeof vi.fn>;
  let mockInsertDiag: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockGetProblem = vi.fn(() => PROBLEM);
    mockGetStrings = vi.fn(async () => STRINGS);
    mockGetUser = vi.fn(async () => ({ id: "user1" }));
    mockGetQuota = vi.fn(async () => ({ plan: "free", diagnosesUsedToday: 0 }));
    mockBumpQuota = vi.fn(async () => undefined);
    mockInsertAttempt = vi.fn(async () => ({ id: "attempt1" }));
    mockDiagnose = vi.fn(async () => ({ text: "you used sin", cacheKey: "k", cacheHit: false, promptTokens: 100, completionTokens: 30 }));
    mockInsertDiag = vi.fn(async () => undefined);

    _resetCheckRouteDeps({
      getProblem: mockGetProblem,
      getProblemStrings: mockGetStrings,
      getUser: mockGetUser,
      getQuota: mockGetQuota,
      bumpDiagnosesQuota: mockBumpQuota,
      insertAttempt: mockInsertAttempt,
      diagnoseStep: mockDiagnose,
      insertDiagnosis: mockInsertDiag,
    } as Parameters<typeof _resetCheckRouteDeps>[0]);
  });

  it("refuses a request whose Origin is another site", async () => {
    const req = new Request("http://localhost/api/problems/p1/check", {
      method: "POST",
      headers: { "content-type": "application/json", origin: "https://evil.example", host: "localhost" },
      body: JSON.stringify({ stepId: "vx", studentExpr: "v_0 * sin(theta)", locale: "en" }),
    });
    const res = await POST(req, { params: Promise.resolve({ id: "p1" }) });
    expect(res.status).toBe(403);
    expect(mockInsertAttempt).not.toHaveBeenCalled();
    expect(mockDiagnose).not.toHaveBeenCalled();
  });

  // The locale is written into the diagnosis prompt (and, in the local
  // preview, a file path): only a known one may reach it.
  it("passes only a known locale on to strings and diagnosis", async () => {
    await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * sin(theta)", locale: "../.." }), { params: Promise.resolve({ id: "p1" }) });
    expect(mockGetStrings).toHaveBeenCalledWith("p1", "en");
    expect(mockDiagnose.mock.calls[0][0].locale).toBe("en");
  });

  it("anonymous correct: returns verify.ok=true, no attempt logged", async () => {
    mockGetUser.mockResolvedValue(null);
    const res = await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * cos(theta)", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.verify.ok).toBe(true);
    expect(body.diagnosis).toBeUndefined();
    expect(body.requiresAuthForDiagnosis).toBeUndefined();
    expect(mockInsertAttempt).not.toHaveBeenCalled();
    expect(mockDiagnose).not.toHaveBeenCalled();
  });

  it("anonymous wrong: returns verify.ok=false + requiresAuthForDiagnosis flag, no diagnosis, no attempt", async () => {
    mockGetUser.mockResolvedValue(null);
    const res = await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * sin(theta)", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.verify.ok).toBe(false);
    expect(body.requiresAuthForDiagnosis).toBe(true);
    expect(body.diagnosis).toBeUndefined();
    expect(mockInsertAttempt).not.toHaveBeenCalled();
    expect(mockDiagnose).not.toHaveBeenCalled();
  });

  it("rejects unknown problem id", async () => {
    mockGetProblem.mockReturnValue(undefined);
    const res = await POST(makeReq({ stepId: "vx", studentExpr: "x", locale: "en" }), { params: Promise.resolve({ id: "nope" }) });
    expect(res.status).toBe(404);
  });

  it("rejects unknown step id", async () => {
    const res = await POST(makeReq({ stepId: "nope", studentExpr: "x", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    expect(res.status).toBe(400);
  });

  it("returns ok=true on correct expression without calling diagnoser", async () => {
    const res = await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * cos(theta)", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.verify.ok).toBe(true);
    expect(body.diagnosis).toBeUndefined();
    expect(mockDiagnose).not.toHaveBeenCalled();
    expect(mockInsertAttempt).toHaveBeenCalledWith(expect.objectContaining({ correct: true }));
  });

  it("calls diagnoser on wrong expression with quota remaining", async () => {
    const res = await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * sin(theta)", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.verify.ok).toBe(false);
    expect(body.diagnosis).toBe("you used sin");
    expect(mockDiagnose).toHaveBeenCalledTimes(1);
    expect(mockBumpQuota).toHaveBeenCalledTimes(1);
  });

  it("does NOT bump quota when diagnosis is a cache hit", async () => {
    mockDiagnose.mockResolvedValueOnce({ text: "cached prose", cacheKey: "k", cacheHit: true, promptTokens: 100, completionTokens: 30 });
    const res = await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * sin(theta)", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    const body = await res.json();
    expect(body.diagnosis).toBe("cached prose");
    expect(mockBumpQuota).not.toHaveBeenCalled();
  });

  it("returns quotaExhausted=true on free user past 5 wrong-step diagnoses", async () => {
    mockGetQuota.mockResolvedValue({ plan: "free", diagnosesUsedToday: 5 });
    const res = await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * sin(theta)", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    const body = await res.json();
    expect(body.verify.ok).toBe(false);
    expect(body.quotaExhausted).toBe(true);
    expect(body.diagnosis).toBeUndefined();
    expect(mockDiagnose).not.toHaveBeenCalled();
  });

  it("paid users have unlimited diagnoses", async () => {
    mockGetQuota.mockResolvedValue({ plan: "starter", diagnosesUsedToday: 999 });
    const res = await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * sin(theta)", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    const body = await res.json();
    expect(body.diagnosis).toBe("you used sin");
    expect(body.quotaExhausted).toBeUndefined();
  });

  it("rejects malformed body", async () => {
    const res = await POST(new Request("http://localhost/api/problems/p1/check", { method: "POST", body: "not json" }), { params: Promise.resolve({ id: "p1" }) });
    expect(res.status).toBe(400);
  });

  it("inserts a problem_diagnoses row when diagnosis runs", async () => {
    await POST(makeReq({ stepId: "vx", studentExpr: "v_0 * sin(theta)", locale: "en" }), { params: Promise.resolve({ id: "p1" }) });
    expect(mockInsertDiag).toHaveBeenCalledWith({ attemptId: "attempt1", cacheKey: "k", cacheHit: false });
  });

  // ── Answer types beyond a typed number ─────────────────────────────────────
  const MULTI: Problem = {
    ...PROBLEM,
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { ...PROBLEM.steps[0], id: "vx_formula", answer: { kind: "formula" } },
      PROBLEM.steps[0],
    ],
  };
  const MULTI_STRINGS = {
    ...STRINGS,
    steps: {
      ...STRINGS.steps,
      approach: {
        prompt: "Which component?",
        choices: [
          { id: "a", text: "v_0 sin", why: "That is the vertical part." },
          { id: "b", text: "v_0 cos" },
          { id: "c", text: "v_0", why: "Only part is horizontal." },
          { id: "d", text: "cos", why: "The speed is missing." },
        ],
      },
    },
  };
  const post = (body: object) => POST(makeReq(body), { params: Promise.resolve({ id: "p1" }) });

  describe("choice, formula, reveal and rating", () => {
    let mockRate: ReturnType<typeof vi.fn>;
    beforeEach(() => {
      mockGetProblem.mockReturnValue(MULTI);
      mockGetStrings.mockResolvedValue(MULTI_STRINGS);
      mockRate = vi.fn(async () => undefined);
      _resetCheckRouteDeps({
        getProblem: mockGetProblem, getProblemStrings: mockGetStrings, getUser: mockGetUser,
        getQuota: mockGetQuota, bumpDiagnosesQuota: mockBumpQuota, insertAttempt: mockInsertAttempt,
        diagnoseStep: mockDiagnose, insertDiagnosis: mockInsertDiag, rateAttempt: mockRate,
      } as Parameters<typeof _resetCheckRouteDeps>[0]);
    });

    it("accepts the right option and logs it as a choice", async () => {
      const body = await (await post({ stepId: "approach", choiceId: "b", locale: "en" })).json();
      expect(body.verify.ok).toBe(true);
      expect(body.answer).toEqual({ kind: "choice", choiceId: "b" });
      expect(mockInsertAttempt).toHaveBeenCalledWith(expect.objectContaining({ studentExpr: "b", answerKind: "choice", outcome: "correct" }));
    });

    it("explains a wrong option without calling the model or naming the right one", async () => {
      const body = await (await post({ stepId: "approach", choiceId: "a", locale: "en" })).json();
      expect(body.verify.ok).toBe(false);
      expect(body.why).toBe("That is the vertical part.");
      expect(body.answer).toBeUndefined();
      expect(mockDiagnose).not.toHaveBeenCalled();
    });

    it("refuses an answer of the wrong shape for the step", async () => {
      expect((await post({ stepId: "approach", studentExpr: "b", locale: "en" })).status).toBe(400);
      expect((await post({ stepId: "vx", choiceId: "b", locale: "en" })).status).toBe(400);
    });

    it("accepts a number to 3 significant figures, and returns the value with its unit", async () => {
      const body = await (await post({ stepId: "vx", studentExpr: "26.3 m/s", locale: "en" })).json();
      expect(body.verify.ok).toBe(true);
      expect(body.answer).toEqual({ kind: "numeric", value: "26.33", units: "m/s" });
    });

    it("wants a formula on a formula step, and accepts an equivalent one", async () => {
      const number = await (await post({ stepId: "vx_formula", studentExpr: "26.33", locale: "en" })).json();
      expect(number.verify.errorCode).toBe("needs_formula");
      const formula = await (await post({ stepId: "vx_formula", studentExpr: "cos(theta) v_0", locale: "en" })).json();
      expect(formula.verify.ok).toBe(true);
      expect(formula.answer.tex).toContain("cos");
    });

    it("reports unreadable input as such, without logging a try or diagnosing", async () => {
      const syntax = await (await post({ stepId: "vx", studentExpr: "30 * (", locale: "en" })).json();
      expect(syntax.verify.errorCode).toBe("syntax");
      const symbol = await (await post({ stepId: "vx", studentExpr: "v_0 * cos(alpha)", locale: "en" })).json();
      expect(symbol.verify).toMatchObject({ errorCode: "unknown_symbol", unknownSymbol: "alpha" });
      expect(mockInsertAttempt).not.toHaveBeenCalled();
      expect(mockDiagnose).not.toHaveBeenCalled();
    });

    it("reveals a step's answer and logs it as revealed, never as correct", async () => {
      const body = await (await post({ stepId: "vx", action: "reveal", locale: "en" })).json();
      expect(body.reveal).toEqual({ kind: "numeric", value: "26.33", units: "m/s" });
      expect(body.attemptId).toBe("attempt1");
      expect(mockInsertAttempt).toHaveBeenCalledWith(expect.objectContaining({ correct: false, outcome: "revealed" }));
    });

    it("reveals to a signed-out visitor without logging", async () => {
      mockGetUser.mockResolvedValue(null);
      const body = await (await post({ stepId: "approach", action: "reveal", locale: "en" })).json();
      expect(body.reveal).toEqual({ kind: "choice", choiceId: "b" });
      expect(body.attemptId).toBeUndefined();
      expect(mockInsertAttempt).not.toHaveBeenCalled();
    });

    it("records a self-rating against the learner's own attempt only when signed in", async () => {
      const attemptId = "3f0e8a52-5b1c-4c8e-9d55-0a4c1f6f1a11";
      await post({ stepId: "vx", action: "rate", attemptId, selfRating: "partly", locale: "en" });
      expect(mockRate).toHaveBeenCalledWith({ userId: "user1", attemptId, selfRating: "partly" });
      mockGetUser.mockResolvedValue(null);
      expect((await post({ stepId: "vx", action: "rate", attemptId, selfRating: "yes", locale: "en" })).status).toBe(401);
    });
  });
});
