// app/api/problems/[id]/check/route.ts
//
// Two-tier UX:
//   anonymous:  deterministic verify only — gets {ok, canonicalValue, studentValue}
//               + a `requiresAuthForDiagnosis: true` flag if wrong, so the client
//               can prompt sign-in. No attempt is logged.
//   signed-in:  verify + LLM diagnosis (within free 5/day quota or unlimited paid).
//               Attempt logged for analytics.
import { NextResponse } from "next/server";
import { z } from "zod";
import { defaultLocale, locales } from "@/i18n/config";
import { isForeignOrigin } from "@/lib/auth/same-origin";
import { canonicalTex, canonicalValueAt, verifyStep, type VerifyResult } from "@/lib/problems/verify";
import { answerKind, formatAnswerValue, numericTolerance, sigFigsOf } from "@/lib/problems/answer";
import { getCheckRouteDeps } from "./deps";
import { enforceIpRateLimit, getClientIp } from "@/lib/rate-limit";
import { acquireStreamSlot } from "@/lib/ask/stream-lock";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Base = { stepId: z.string().min(1).max(80), locale: z.string().min(2).max(5) };

// `action` is optional so a request from a page loaded before this shipped
// (no action, a studentExpr) still checks.
const BodySchema = z.union([
  z.object({ ...Base, action: z.literal("reveal") }),
  z.object({
    ...Base,
    action: z.literal("rate"),
    attemptId: z.string().uuid(),
    selfRating: z.enum(["yes", "partly", "no"]),
  }),
  z.object({ ...Base, action: z.literal("check").optional(), choiceId: z.enum(["a", "b", "c", "d"]) }),
  z.object({ ...Base, action: z.literal("check").optional(), studentExpr: z.string().min(1).max(2000) }),
]);

const FREE_DIAGNOSES_PER_DAY = 5;

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  // The signed-in path reads the session cookie (or the app's bearer token) and
  // writes attempts and spends the diagnosis quota, so another site must not be
  // able to post here. The app sends no Origin, which passes.
  if (isForeignOrigin(req)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { id: problemId } = await ctx.params;
  const deps = getCheckRouteDeps();

  // Per-IP throttle. The anonymous verify path has no per-user gate, so this is
  // the only limit standing between a bot and unbounded enumeration. Generous
  // enough not to affect a real student working through a problem set.
  const ipLimit = await enforceIpRateLimit({
    routeKey: "problems:check",
    max: 120,
    windowMs: 60 * 60 * 1000,
    ip: getClientIp(req.headers),
  });
  if (!ipLimit.ok) {
    return NextResponse.json(
      { error: "RATE_LIMITED" },
      { status: 429, headers: { "retry-after": String(ipLimit.retryAfterSeconds) } },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try { body = BodySchema.parse(await req.json()); }
  catch (e) { return NextResponse.json({ error: "BAD_REQUEST", message: (e as Error).message }, { status: 400 }); }
  // The locale goes into the diagnosis prompt and, in the local preview, into a
  // file path, so it must be one of ours, never free text from the body.
  if (!(locales as readonly string[]).includes(body.locale)) body = { ...body, locale: defaultLocale };

  const problem = deps.getProblem(problemId);
  if (!problem) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const step = problem.steps.find((s) => s.id === body.stepId);
  if (!step) return NextResponse.json({ error: "BAD_STEP_ID" }, { status: 400 });

  const kind = answerKind(step);
  const concreteInputs: Record<string, number> = Object.fromEntries(
    Object.entries(problem.inputs).map(([k, v]) => [k, v.value]),
  );
  /** The step's answer, formatted for the page. Sent only once the step is settled. */
  const answerForDisplay = () => {
    if (step.answer?.kind === "choice") return { kind, choiceId: step.answer.correct };
    if (kind === "formula") return { kind, tex: canonicalTex(step) };
    return {
      kind,
      value: formatAnswerValue(canonicalValueAt(step, concreteInputs), sigFigsOf(step)),
      units: step.units,
    };
  };

  // ── Self-rating after a reveal ────────────────────────────────────────────
  if (body.action === "rate") {
    const user = await deps.getUser(req);
    if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
    await deps.rateAttempt({ userId: user.id, attemptId: body.attemptId, selfRating: body.selfRating });
    return NextResponse.json({ ok: true });
  }

  // ── Reveal ("Show me") ────────────────────────────────────────────────────
  if (body.action === "reveal") {
    const user = await deps.getUser(req);
    const attempt = user
      ? await deps.insertAttempt({
          userId: user.id, problemId, stepId: body.stepId,
          studentExpr: "", correct: false, answerKind: kind, outcome: "revealed",
        })
      : null;
    return NextResponse.json({ reveal: answerForDisplay(), attemptId: attempt?.id });
  }

  // ── Check ─────────────────────────────────────────────────────────────────
  // A choice sent to a typed step, or the reverse, is a stale or forged page.
  const isChoiceBody = "choiceId" in body;
  if (isChoiceBody !== (kind === "choice")) {
    return NextResponse.json({ error: "BAD_REQUEST", message: "answer does not fit this step" }, { status: 400 });
  }

  let verify: VerifyResult;
  let submitted: string;
  let why: string | undefined;
  if ("choiceId" in body) {
    submitted = body.choiceId;
    const ok = step.answer?.kind === "choice" && step.answer.correct === body.choiceId;
    verify = { ok, studentValue: NaN, canonicalValue: NaN, diff: NaN };
    if (!ok) {
      const strings = await deps.getProblemStrings(problemId, body.locale);
      why = strings?.steps[body.stepId]?.choices?.find((c) => c.id === submitted)?.why;
    }
  } else {
    submitted = body.studentExpr;
    // Verify ALWAYS runs — it's free, deterministic, and what we want every
    // visitor to feel: instant correctness feedback without any sign-in wall.
    // A numeric step is evaluated at the problem's stated inputs, so "200"
    // for v=25 m/s, t=8 s is accepted alongside `v * t`.
    verify = kind === "formula"
      ? verifyStep({ step, studentExpr: submitted, requireFormula: true })
      : verifyStep({ step, studentExpr: submitted, concreteInputs, toleranceRel: numericTolerance(step) });
  }

  // The answer could not be read at all: say so, and do not count it as a try.
  if (verify.errorCode) return NextResponse.json({ verify });

  const user = await deps.getUser(req);
  const settled = verify.ok ? { answer: answerForDisplay() } : {};

  // Anonymous: return verify result + auth CTA flag if wrong. No attempt logged.
  if (!user) {
    if (verify.ok) return NextResponse.json({ verify, ...settled });
    // A wrong option explains itself, so there is nothing to sign in for.
    if (kind === "choice") return NextResponse.json({ verify, why });
    return NextResponse.json({ verify, requiresAuthForDiagnosis: true });
  }

  // Signed-in: log the attempt for analytics + maybe-diagnose if wrong.
  const attempt = await deps.insertAttempt({
    userId: user.id, problemId, stepId: body.stepId,
    studentExpr: submitted, correct: verify.ok, answerKind: kind,
    outcome: verify.ok ? "correct" : "wrong",
  });

  if (verify.ok) {
    return NextResponse.json({ verify, ...settled });
  }
  if (kind === "choice") return NextResponse.json({ verify, why });

  // Wrong step → maybe diagnose. One diagnosis per user at a time: the daily
  // quota is read here and bumped after the model call, so parallel requests
  // would otherwise all pass the same read.
  const release = await acquireStreamSlot(`diagnose:${user.id}`, 15_000);
  if (!release) return NextResponse.json({ verify, quotaExhausted: false });
  try {
    const quota = await deps.getQuota(user.id);
    const isFree = quota.plan === "free";
    if (isFree && quota.diagnosesUsedToday >= FREE_DIAGNOSES_PER_DAY) {
      return NextResponse.json({ verify, quotaExhausted: true });
    }

    const strings = await deps.getProblemStrings(problemId, body.locale);
    const stepStrings = strings?.steps[body.stepId];
    if (!strings || !stepStrings) {
      return NextResponse.json({ error: "STRINGS_MISSING" }, { status: 500 });
    }

    const diag = await deps.diagnoseStep({
      problemStatement: strings.statement,
      step,
      stepPrompt: stepStrings.prompt,
      commonMistakes: stepStrings.commonMistakes ?? [],
      studentExpr: submitted,
      canonicalValue: verify.canonicalValue,
      studentValue: verify.studentValue,
      locale: body.locale,
    });

    await deps.insertDiagnosis({ attemptId: attempt.id, cacheKey: diag.cacheKey, cacheHit: diag.cacheHit });

    if (!diag.cacheHit) {
      await deps.bumpDiagnosesQuota(user.id);
    }

    return NextResponse.json({ verify, diagnosis: diag.text });
  } finally {
    release();
  }
}
