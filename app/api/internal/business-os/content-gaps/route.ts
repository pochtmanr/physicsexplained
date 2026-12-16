import { NextResponse } from "next/server";
import { rejectInternalRequest } from "@/lib/business-os/internal-auth";
import { computeContentGaps, type StoredPage } from "@/lib/content/gaps";
import { getServiceClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

// Content gaps for Business OS: broken links, coming-soon topics and pages
// with no translation (lib/content/gaps.ts), each with the demand logged for
// it in the last 90 days (404 hits, English fallbacks, topic requests), plus
// demand for targets that are not gaps in the scan (mistyped URLs and so on).
// Same bearer token as the accounts route. SQL in migration 0024.

const DAYS = 90;

interface Demand {
  target: string;
  kind: "404" | "locale_fallback" | "request";
  events: number;
  visitors: number;
  with_email: number;
  locales: string[];
  last_at: string;
}

export async function GET(req: Request) {
  const rejected = rejectInternalRequest(req);
  if (rejected) return rejected;

  const to = new Date().toISOString().slice(0, 10);
  const from = new Date(Date.now() - (DAYS - 1) * 86_400_000).toISOString().slice(0, 10);
  const db = getServiceClient();
  const [demand, pages] = await Promise.all([
    db.rpc("bos_content_demand", { p_from: from, p_to: to }),
    db.rpc("bos_content_pages"),
  ]);
  if (demand.error || !Array.isArray(demand.data) || pages.error || !Array.isArray(pages.data)) {
    return NextResponse.json({ error: "UNAVAILABLE" }, { status: 500 });
  }

  const byTarget = new Map<string, Record<string, number>>();
  for (const d of demand.data as Demand[]) {
    const counts = byTarget.get(d.target) ?? {};
    counts[d.kind] = d.events;
    byTarget.set(d.target, counts);
  }
  const gaps = computeContentGaps(pages.data as StoredPage[]).map((g) => ({
    ...g,
    demand: byTarget.get(g.target) ?? {},
  }));

  return NextResponse.json({ project: "physics", generated_at: new Date().toISOString(), from, to, gaps, demand: demand.data });
}
