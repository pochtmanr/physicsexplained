import { NextResponse } from "next/server";
import { rejectInternalRequest } from "@/lib/business-os/internal-auth";
import { getServiceClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

// Support tickets for Business OS, oldest first, each with the sender's plan
// and billing provider when the sender has an account. Same bearer token as
// the accounts and inbox routes. SQL in migration 0037.
//   ?after=<ISO time>   tickets created after this; `next` is the cursor
//   ?limit=<n>          page size, 1 to 500 (default 200)

const PAGE_SIZE = 200;
const MAX_PAGE_SIZE = 500;

export async function GET(req: Request) {
  const rejected = rejectInternalRequest(req);
  if (rejected) return rejected;

  const params = new URL(req.url).searchParams;
  const after = params.get("after");
  if (after !== null && Number.isNaN(Date.parse(after))) {
    return NextResponse.json({ error: "BAD_CURSOR" }, { status: 400 });
  }
  const asked = params.get("limit");
  const limit = asked === null ? PAGE_SIZE : Number(asked);
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_PAGE_SIZE) {
    return NextResponse.json({ error: "BAD_LIMIT" }, { status: 400 });
  }

  const { data, error } = await getServiceClient().rpc("bos_support_tickets", {
    // Passed through as sent: Postgres keeps microseconds, a JS Date does not.
    p_after: after,
    p_limit: limit,
  });
  const tickets = (data as { tickets?: unknown } | null)?.tickets;
  if (error || !Array.isArray(tickets)) {
    if (error) console.error("[business-os/support] read failed:", error.message);
    return NextResponse.json({ error: "UNAVAILABLE" }, { status: 500 });
  }

  const next = tickets.length === limit ? (tickets[tickets.length - 1] as { created_at: string }).created_at : null;
  return NextResponse.json({
    project: "physics",
    generated_at: new Date().toISOString(),
    tickets,
    count: (data as { count?: number }).count ?? 0,
    next,
  });
}
