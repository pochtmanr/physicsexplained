import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

// Account figures for Business OS, the company's internal dashboard. It calls
// this with `Authorization: Bearer <BOS_ACCOUNTS_TOKEN>`; without that env var
// the route is off. Data comes from the two functions in migration 0018.
//   ?view=summary               counts, splits, sign-ups per day
//   ?view=list&after=<id>       one page of accounts, `next` is the cursor

// Sign-in is open to anyone and creates the account on first use. If a switch
// to close registration is ever added, report it here.
const REGISTRATION = {
  open: true,
  methods: { web: ["google"], ios: ["apple", "google", "email"] },
};

const PAGE_SIZE = 500;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const digest = (value: string) => new Uint8Array(createHash("sha256").update(value).digest());

function authorized(req: Request, token: string): boolean {
  const header = req.headers.get("authorization") ?? "";
  if (!header.startsWith("Bearer ")) return false;
  return timingSafeEqual(digest(header.slice("Bearer ".length)), digest(token));
}

export async function GET(req: Request) {
  const token = process.env.BOS_ACCOUNTS_TOKEN?.trim();
  if (!token) return NextResponse.json({ error: "UNCONFIGURED" }, { status: 503 });
  if (!authorized(req, token)) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });

  const params = new URL(req.url).searchParams;
  const db = getServiceClient();

  if (params.get("view") === "list") {
    const after = params.get("after");
    if (after !== null && !UUID.test(after)) return NextResponse.json({ error: "BAD_CURSOR" }, { status: 400 });
    const { data, error } = await db.rpc("bos_accounts_page", { p_after: after, p_limit: PAGE_SIZE });
    if (error || !Array.isArray(data)) return NextResponse.json({ error: "UNAVAILABLE" }, { status: 500 });
    const last = data.length === PAGE_SIZE ? (data[data.length - 1] as { id: string }).id : null;
    return NextResponse.json({ rows: data, next: last });
  }

  const { data, error } = await db.rpc("bos_accounts_summary");
  if (error || !data) return NextResponse.json({ error: "UNAVAILABLE" }, { status: 500 });
  return NextResponse.json({
    project: "physics",
    generated_at: new Date().toISOString(),
    registration: REGISTRATION,
    summary: data,
  });
}
