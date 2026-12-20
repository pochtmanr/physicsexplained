// app/api/problems/[id]/route.ts — one practice problem without its answers,
// for the iOS app, which plays problems natively. Public: the problem page
// shows the same text to anyone. The body is built by buildProblemPayload
// (lib/problems/client-payload.ts), the same view the page hands the browser.
//
//   GET /api/problems/<id>?locale=en
//   200 ProblemPayload | 404 { error: "NOT_FOUND" } | 429 { error: "RATE_LIMITED" }
import { NextResponse } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";
import { getProblem } from "@/lib/content/problems";
import { getProblemStringsOrEnglish } from "@/lib/problems/strings";
import { buildProblemPayload } from "@/lib/problems/client-payload";
import { enforceIpRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id: problemId } = await ctx.params;

  const ipLimit = await enforceIpRateLimit({
    routeKey: "problems:get",
    max: 600,
    windowMs: 60 * 60 * 1000,
    ip: getClientIp(req.headers),
  });
  if (!ipLimit.ok) {
    return NextResponse.json(
      { error: "RATE_LIMITED" },
      { status: 429, headers: { "retry-after": String(ipLimit.retryAfterSeconds) } },
    );
  }

  const problem = getProblem(problemId);
  if (!problem) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  // The locale picks a strings row, so it must be one of ours.
  const asked = new URL(req.url).searchParams.get("locale") ?? defaultLocale;
  const locale = (locales as readonly string[]).includes(asked) ? asked : defaultLocale;

  let found: Awaited<ReturnType<typeof getProblemStringsOrEnglish>>;
  try {
    found = await getProblemStringsOrEnglish(problemId, locale);
  } catch (e) {
    console.error("[problems:get] strings read failed", e);
    return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
  }
  // A problem in the registry whose text is not published yet.
  if (!found) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  return NextResponse.json(buildProblemPayload(problem, found.strings, found.inEnglish), {
    headers: { "cache-control": "public, max-age=300" },
  });
}
