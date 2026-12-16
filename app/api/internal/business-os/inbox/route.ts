import { NextResponse } from "next/server";
import { rejectInternalRequest } from "@/lib/business-os/internal-auth";
import { getServiceClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

// What visitors sent, for Business OS: contact messages, "notify me" sign-ups,
// newsletter subscriptions and topic requests with an email, oldest first,
// plus totals. Same bearer token as the accounts route. SQL in migration 0024.
//   ?after=<ISO time>   rows created after this; `next` is the cursor

const PAGE_SIZE = 200;

export async function GET(req: Request) {
  const rejected = rejectInternalRequest(req);
  if (rejected) return rejected;

  const after = new URL(req.url).searchParams.get("after");
  if (after !== null && Number.isNaN(Date.parse(after))) {
    return NextResponse.json({ error: "BAD_CURSOR" }, { status: 400 });
  }

  const { data, error } = await getServiceClient().rpc("bos_inbox", {
    // Passed through as sent: Postgres keeps microseconds, a JS Date does not.
    p_after: after,
    p_limit: PAGE_SIZE,
  });
  const rows = (data as { rows?: unknown } | null)?.rows;
  if (error || !Array.isArray(rows)) return NextResponse.json({ error: "UNAVAILABLE" }, { status: 500 });

  const next = rows.length === PAGE_SIZE ? (rows[rows.length - 1] as { created_at: string }).created_at : null;
  return NextResponse.json({ project: "physics", generated_at: new Date().toISOString(), rows, counts: data.counts, next });
}
