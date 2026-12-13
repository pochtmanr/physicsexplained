import { NextResponse } from "next/server";
import { getRequestClient } from "@/lib/supabase-server";
import { getSolvedProblemIds } from "@/lib/train/progress";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Ids of the practice problems the caller has solved. */
export async function GET(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  try {
    return NextResponse.json({ solved: await getSolvedProblemIds(db, user.id) });
  } catch (e) {
    console.error("[train/progress]", e);
    return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
  }
}
