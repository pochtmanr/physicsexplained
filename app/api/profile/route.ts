import { NextResponse } from "next/server";
import { getRequestClient } from "@/lib/supabase-server";
import { parseSurvey } from "@/lib/profile/survey";
import { BRANCH_SLUGS } from "@/lib/profile/survey-branches";
import { readProfile, writeProfile } from "@/lib/profile/survey-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The reader's optional profile answers, for the iOS app, which signs its
 * requests with a bearer token and cannot call the server actions in
 * app/actions/profile.ts. The rules are the same ones: lib/profile/survey.ts.
 * Every query runs through the caller's own client, so row level security
 * (migration 0031) keeps each reader to their own row.
 */

function unauthenticated() {
  return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
}

function badRequest() {
  return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
}

function dbError() {
  return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
}

/**
 * The caller's answers, whether the welcome questions were finished or skipped
 * (here or on the website), and the branches a reader can pick.
 */
export async function GET(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return unauthenticated();
  try {
    const { survey, welcomed } = await readProfile(db, user.id);
    return NextResponse.json({ survey, welcomed, branches: BRANCH_SLUGS });
  } catch (e) {
    // Never an empty survey here: the app must not take a failed read for "not asked yet".
    console.error("[profile]", e);
    return dbError();
  }
}

/**
 * Saves the answers present in the body; the others are left as they are.
 * `welcomed: true` also marks the welcome questions as seen, so neither the
 * app nor the website asks again.
 */
export async function PUT(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return unauthenticated();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return badRequest();
  }
  const answers = parseSurvey(body, BRANCH_SLUGS);
  if (!answers) return badRequest();
  const welcomed = (body as Record<string, unknown>).welcomed;
  if (welcomed !== undefined && typeof welcomed !== "boolean") return badRequest();

  try {
    if (!(await writeProfile(db, user.id, answers, welcomed === true))) return dbError();
  } catch (e) {
    console.error("[profile]", e);
    return dbError();
  }
  return NextResponse.json({ ok: true });
}
