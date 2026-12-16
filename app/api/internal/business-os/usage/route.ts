import { NextResponse } from "next/server";
import { rejectInternalRequest } from "@/lib/business-os/internal-auth";
import { getServiceClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

// Usage figures for Business OS: Ask volume and AI cost, diagnoses, practice
// attempts, saves, plus the most practised topics and most saved items.
// Same bearer token as the accounts route. Data comes from migration 0023.
//   ?from=YYYY-MM-DD&to=YYYY-MM-DD   UTC days, inclusive; default the last 90
//                                    days, at most 366 days.

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 86_400_000;
const DEFAULT_DAYS = 90;
const MAX_DAYS = 366;

function parseDay(value: string | null): number | null {
  if (value === null || !DATE.test(value)) return null;
  const ms = Date.parse(`${value}T00:00:00Z`);
  return Number.isNaN(ms) || new Date(ms).toISOString().slice(0, 10) !== value ? null : ms;
}

const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export async function GET(req: Request) {
  const rejected = rejectInternalRequest(req);
  if (rejected) return rejected;

  const params = new URL(req.url).searchParams;
  const today = Date.parse(`${new Date().toISOString().slice(0, 10)}T00:00:00Z`);
  const to = params.has("to") ? parseDay(params.get("to")) : today;
  const from = params.has("from") ? parseDay(params.get("from")) : to === null ? null : to - (DEFAULT_DAYS - 1) * DAY_MS;
  if (from === null || to === null || from > to || (to - from) / DAY_MS + 1 > MAX_DAYS) {
    return NextResponse.json({ error: "BAD_RANGE" }, { status: 400 });
  }

  const db = getServiceClient();
  const range = { p_from: isoDay(from), p_to: isoDay(to) };
  const [daily, top] = await Promise.all([db.rpc("bos_usage_daily", range), db.rpc("bos_usage_top", range)]);
  if (daily.error || !Array.isArray(daily.data) || top.error || !top.data) {
    return NextResponse.json({ error: "UNAVAILABLE" }, { status: 500 });
  }
  return NextResponse.json({
    project: "physics",
    generated_at: new Date().toISOString(),
    from: range.p_from,
    to: range.p_to,
    daily: daily.data,
    top: top.data,
  });
}
